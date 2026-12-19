import { useEffect, useState } from "react";

export default function useTheam(){
const [theam,setTheam] = useState(()=>{
    try{
        const savedtheam = localStorage.getItem("theam");
        if(savedtheam) return savedtheam;
    }
    catch{}
    return window.matchMedia("(prefers-color-scheme:dark)").matches?"dark" : "light"
});
useEffect(()=>{
    document.documentElement.classList.toggle("dark",theam === "dark");
    try{
        localStorage.setItem("theam",theam);

    }
    catch{}

},[theam]);

return {theam , setTheam}
}