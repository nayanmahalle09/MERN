
require('dotenv').config(); 
const express = require('express')
const app = express()
const port = process.env.PORT;

const gitHubData ={
  "login": "Nayan",
  "id": 21154,
  "node_id": "MDQ6VXNlcjIxMTU0",
  "avatar_url": "https://avatars.githubusercontent.com/u/21154?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Nayan",
  "html_url": "https://github.com/Nayan",
  "followers_url": "https://api.github.com/users/Nayan/followers",
  "following_url": "https://api.github.com/users/Nayan/following{/other_user}",
  "gists_url": "https://api.github.com/users/Nayan/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Nayan/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Nayan/subscriptions",
  "organizations_url": "https://api.github.com/users/Nayan/orgs",
  "repos_url": "https://api.github.com/users/Nayan/repos",
  "events_url": "https://api.github.com/users/Nayan/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Nayan/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "Nayan Ambali",
  "company": "@confluxtoo ",
  "blog": "https://finflux.co",
  "location": "Bengaluru",
  "email": null,
  "hireable": null,
  "bio": "Founder, CEO at Finflux",
  "twitter_username": "nayanga",
  "public_repos": 71,
  "public_gists": 0,
  "followers": 70,
  "following": 33,
  "created_at": "2008-08-19T15:34:10Z",
  "updated_at": "2024-08-19T12:29:44Z"
}


app.get('/', (req, res) => {
  res.send('HomePage')
})

app.get("/login",(req,res)=>{
    res.send("Login")
})

app.get("/logout",(req,res)=>{
    res.send("<h1> You have Logout SucessFully </h1>");
})

app.get("/github",(req,res)=>{
    res.json(gitHubData)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
