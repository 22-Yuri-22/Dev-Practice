import React from "react";
import Title from "./title";
import Author from "./author";
import Type from "./type";
import Description from "./description";

function NovelBlog ({title,author,type,description}){
    return(
        <div className="novel-post">
            <Title title={title}/>
            <Author author={author}/>
            <Type type={type}/>
            <Description description={description}/>
        </div>
    )
}
 export default NovelBlog;