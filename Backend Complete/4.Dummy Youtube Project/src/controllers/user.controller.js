import mongoose, { mongo } from "mongoose";
import { User } from "../models/user.models.js";
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import jwt from "jsonwebtoken"

const generateAccessTokenAndRefreshTokens = async(userId)=>{
  try {

    const user=await User.findById(userId)
    const accessToken=user.generateAccessToken();
    const refreshToken=user.generateRefreshToken();

    user.refreshToken=refreshToken
    await user.save({ validateBeforeSave: false })

    return {accessToken,refreshToken}
    
  } catch (error) {
      throw new Error("Something went wrong while generating Access and Refresh Tokens")
  }
}


const registerUser = async (req, res) => {
  const {username, fullName, email, password } = req.body
  

  // Validate fields
  if ([username, fullName, email, password].some(field => !field?.trim())) {
    return res.status(400).send("All fields are compulsory");
  }

  // 🔥 Check if user already exists
  const existingUser = await User.findOne({
    $or: [
      { username: username },
      { email: email }
    ]
  });

  if (existingUser) {
    return res.status(409).json({
      message: "Username or Email already exists"
    });
  }

  const avatarLocalPath = (req.files && Array.isArray(req.files.avatar) && req.files.avatar.length > 0)
  ? req.files.avatar[0].path
  : null;

  // const avatarLocalPath=req.files?.avatar[0]?.path;
  // const coverImageLocalPath=req.files?.coverImage[0]?.path;

  let coverImageLocalPath;
  if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length >0){
    coverImageLocalPath=req.files.coverImage[0].path
  }

  if(!avatarLocalPath){
    return res.status(400).json({
        message:"Upload Avatar Image"
    })
  }


  const avatar = await uploadOnCloudinary(avatarLocalPath)
  const coverImage =await uploadOnCloudinary(coverImageLocalPath)

 const user= await User.create({
    fullName:fullName,
    email:email,
    password:password,
    username:username.toLowerCase(),
    avatar:avatar.url,
    coverImage:coverImage?.url || ""
  })

  const createdUser=await User.findById(user._id).select(
    "-password -refreshToken"
  )

  if(!createdUser){
        return res.status(500).json({
            message:"Unable to register the User"
        })
  }


 return res.status(201).json({
  message: "User registered successfully",
  user: createdUser,
});

};


const loginUser=async (req,res)=>{

    const{username,password,email}=req.body

    if(!username && !email)
    {
      return res.status(400).json({
        "message":"Username or email is required"
      })
    }

     const user=await User.findOne({
         $or: [{ username }, { email }]
    })

    if(!user){
       return res.status(404).json({
          message:"User Not Found"
        })
    }

    const isPasswordValid=await user.isPasswordCorrect(password);

    if(!isPasswordValid){
       return res.status(401).json({
          message:"Password is Incorrect"
        })
    }

    const{accessToken,refreshToken}=await generateAccessTokenAndRefreshTokens(user._id);

  const loggedInUser = await User.findById(user._id).select("-password -refreshToken");

  return res

  .cookie("refreshToken",refreshToken,{
    httpOnly:true,
    secure:true
  })

  .status(200)

  .cookie("accessToken",accessToken,{
    httpOnly:true,
    secure:true
  })

  .json({
      success: true,
      message: "Login successful",
      user: loggedInUser
    });
};

const logoutUser= async(req,res)=>{
     try {
        await User.findByIdAndUpdate(
         req.user._id,
         {
           $unset:{refreshToken:""}
         },
 
         {
           new:true
         }
       )
 
 
     return res
 
     .clearCookie("accessToken",{
       httpOnly:true,
       secure:true
     })
 
     .clearCookie("refreshToken",{
       httpOnly:true,
       secure:true
     })
 
 
     .status(200).json({
       success: true,
       message: "User logged out successfully"
     });

     
     } catch (error) {
        return res.status(500).json({
      success: false,
      message: "Error during logout",
      error: error.message
     })

    }

}


const refreshAccessToken=async (req,res)=>{

  const incomingRefreshToken=
  req.cookies.refreshToken ||
  req.body.refreshToken    ||
  req.header("Authorization")?.replace("Bearer ","")

  if(!incomingRefreshToken){
    return res.status(401).json({
      "message":"Unauthorized Request"
    })
  }

  const decodedToken=jwt.verify(

    incomingRefreshToken,
    process.env.REFRESH_TOKEN_SECRET
  )

  const user= await User.findById(decodedToken?._id)

   if(!user){
    return res.status(401).json({
      "message":"Invalid Refresh Token"
    })
  }


  if( incomingRefreshToken !==user?.refreshToken ){
    return  res.status(401).json({
        "message":"Refresh Token is Expired or not Valid"
      })
  }

  const{accessToken,refreshToken}=await generateAccessTokenAndRefreshTokens(user._id)


  return res

      .status(200)
      .cookie("accessToken",accessToken,
        {
          httpOnly:true,
          secure:true
        }
      )

      .cookie("refreshToken",refreshToken,
        {
          httpOnly:true,
          secure:true
        }
      )

      .json({
        "message":"New tokens generated successfully"
      })

}

const changeCurrentPassword=async (req,res)=>{

  console.log("Request body:", req.body);


    const{oldPassword,newPassword}=req.body

    const user=await User.findById(req.user?._id).select("+password")

    const isPasswordCorrect=await user.isPasswordCorrect(oldPassword)

    if(!isPasswordCorrect){
        return res.status(400).json({
          "message":"Invalid Old Password"
        })
    }

    const isSamePassword = await user.isPasswordCorrect(newPassword);
    if (isSamePassword) {
      return res.status(400).json({ message: "New password must be different from the old one" });
    }

    user.password=newPassword;
    await user.save({validateBeforeSave:false})

     return res
    .status(200)
    .json({
      "message":"Password changed SuccessFully"
    })
}

const getCurrentUser = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch current user",
      error: error.message,
    });
  }
};

const updateAccountDetails= async(req,res)=>{

  const{fullName,email}=req.body

  if( !fullName || !email ){
      return res.status(400).json({
        "message":"FullName and Email Both the fields are required"
      })
  }


  const updatedUser=await User.findByIdAndUpdate(
    req.user._id,
   {
            $set: {
                fullName:fullName,
                email: email
            }
        },
        {new: true}
        
    ).select("-password")


  return res.status(200).json({
    message: "Account updated successfully",
    user: updatedUser,
  });
};


const updatedUserAvatarImage=async (req,res)=>{

    const avatarLocalPath=req.file?.path;

    if(!avatarLocalPath){
      return res.status(400).json({
        "message":"Avatar File is missing"
      })
    }

    const avatar=await uploadOnCloudinary(avatarLocalPath)


    if(!avatar.url){
      return res.status(400).json({
        "message":"Fail to upload the Avatar Image on Cloudinary"
      })

    }

    const user=await User.findByIdAndUpdate(
      req.user?._id,
      {
        $set:{
          avatar: avatar.url
        }
      },

        {new:true}
      
    ).select("-password")


    return res

    .status(200)
    .json({
      "message":"Avatar Image Uploaded Successfully",
      user
    })
}

const updatedUserCoverImage=async (req,res)=>{

    const coverImageLocalPath=req.file?.path;

    if(!coverImageLocalPath){
      return res.status(400).json({
        "message":"coverImage File is missing"
      })
    }

    const coverImage=await uploadOnCloudinary(coverImageLocalPath)


    if(!coverImage.url){
      return res.status(400).json({
        "message":"Fail to upload the Cover Image on Cloudinary"
      })

    }

    const user=await User.findByIdAndUpdate(
      req.user?._id,
      {
        $set:{
          coverImage: coverImage.url
        }
      },

        {new:true}
      
    ).select("-password")


    return res

    .status(200)
    .json({
      "message":"Cover Image Uploaded Successfully",
      user
    })
}

const getUserChannelProfile = async (req, res) => {
  try {
    const { username } = req.params;
    if (!username?.trim()) {
      return res.status(400).json({ message: "Username is missing" });
    }

    const loggedInUserId = req.user?._id;

    const channel = await User.aggregate([
      { $match: { username: username.toLowerCase() } },

      {
        $lookup: {
          from: "subscription",
          localField: "_id",
          foreignField: "channel",
          as: "subscribers"
        }
      },
      {
        $lookup: {
          from: "subscription",
          localField: "_id",
          foreignField: "subscriber",
          as: "subscribedTo"
        }
      },
      {
        $addFields: {
          subscriberCount: { $size: "$subscribers" },
          subscribedToCount: { $size: "$subscribedTo" },
          isSubscribed: {
            $cond: {
              if: { $in: [loggedInUserId, "$subscribers.subscriber"] },
              then: true,
              else: false
            }
          }
        }
      },
      {
        $project: {
          fullName: 1,
          username: 1,
          subscriberCount: 1,
          subscribedToCount: 1,
          isSubscribed: 1,
          avatar: 1,
          coverImage: 1,
          email: 1
        }
      }
    ]);

    if (!channel.length) {
      return res.status(404).json({ message: "Channel not found" });
    }

    return res.status(200).json({
      message: "Channel fetched successfully",
      data: channel[0]
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

const getWatchHistory =async (req, res) => {
  const user = await User.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(req.user._id)
      }
    },
    {
      $lookup: {
        from: "videos",
        localField: "watchHistory",
        foreignField: "_id",
        as: "watchHistory",
        pipeline: [
          {
            $lookup: {
              from: "users",
              localField: "owner",
              foreignField: "_id",
              as: "owner",
              pipeline: [
                {
                  $project: {
                    fullName: 1,
                    username: 1,
                    avatar: 1
                  }
                }
              ]
            }
          },
          {
            $addFields: {
              owner: { $first: "$owner" } 
            }
          }
        ]
      }
    }
  ]);

  return res.status(200).json({
    message: "Watch history fetched successfully",
    data: user[0]?.watchHistory || []
  });
};


export 
{ registerUser
  ,loginUser,
  logoutUser,
refreshAccessToken,
changeCurrentPassword,
getCurrentUser,
updateAccountDetails,
updatedUserAvatarImage,
updatedUserCoverImage,
getUserChannelProfile,
getWatchHistory};
