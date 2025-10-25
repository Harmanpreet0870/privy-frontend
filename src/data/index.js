import {faker} from '@faker-js/faker';
import {
    ChatCircleDots,
    Gear,
    GearSix,
    Phone,
    SignOut,
    User,
    Users,
}from "phosphor-react";

import { Divider, Stack } from '@mui/material';

export const Nav_Buttons = [
    {
        index:0,
        icon:<ChatCircleDots/>,  
    },
    {
        index:1,
        icon:<User/>,  
    },
    {
        index:2,
        icon:<Phone/>,  
    },
];

// src/data.js
const ChatList = [
  {
    id: 1,
    name: "Aman",
    lastName: "K",
    message: "Hey! How are you?",
    time: "10:12",
    online: true,
    avatar: "https://i.pravatar.cc/150?img=1",
    pinned: true,
  },
  {
    id: 2,
    name: "Neha",
    lastName: "S",
    message: "Let's meet today.",
    time: "09:40",
    online: false,
    avatar: "https://i.pravatar.cc/150?img=2",
    pinned: false,
  },
  {
    id: 3,
    name: "Ravi",
    lastName: "P",
    message: "I pushed the update.",
    time: "Yesterday",
    online: true,
    avatar: "https://i.pravatar.cc/150?img=3",
    pinned: false,
  },
  {
    id: 4,
    name: "Sonal",
    lastName: "M",
    message: "Nice! 👍",
    time: "Mon",
    online: false,
    avatar: "https://i.pravatar.cc/150?img=4",
    pinned: false,
  },
];




const Chat_History=[
    {
        type:"msg",
        message:"Hello",
        incoming:true,
        outgoing:false,
    },
    {
        type:"divider",
        text:"Today",
    },
    {
        type:"msg",
        message:"Hi",
        incoming:false,
        outgoing:true,
    },
    {
        type:"msg",
        message:"How are you?",
        incoming:true,
        outgoing:false,
    },
    {
        type:"msg",
        message:"I am fine",
        incoming:false,
        outgoing:true,
    },
    {
        type:"msg",
        subtype:"img",
        message:faker.image.urlLoremFlickr({ category: "food" }),
        
        
        incoming:true,
        outgoing:false,
    },
    {
        type:"msg",
        subtype:"reply",
        reply:"This is nice",
        message:"This is reply",
        incoming:false,
        outgoing:true,


    },
    {
        type:"msg",
        message:"Bye",
        incoming:true,
        outgoing:false,
    },
     {
        type:"msg",
        message:"Sure?",
        incoming:false,
        outgoing:true,
    },
    {
        type:"msg",
        message:"oK bye",
        incoming:true,
        outgoing:false,
    },
    
];
const Profile_Menu=[
{
    title:"Profile",
    icon:<User/>,
},
{
    title:"Settings",
    icon:<Gear/>,
},
{
    title:"Logout",
    icon:<SignOut/>,

    
},

];


const Message_Option=[
{
    title:"Reply",
    
},
{
    title:"React to message",
    
},
{
    title:"Forward message",
    
},
{
    title:"Delete message",
    
},
{
    title:"Star message",
    
},
{
    title:"Report message", 
    
},

]


export default ChatList;
export { Chat_History , Message_Option, Profile_Menu};