import {  Inter } from "next/font/google";
import React from "react";
import Header from "./_header";
import Footer from "./_footer";



const interSans = Inter({
  subsets: ["latin"],
});


export default function Layout({children} : React.PropsWithChildren) {


    return(
        <>
            <div className={`${interSans.className} bg-gray-100 min-h-screen flex flex-col`}>
                <Header />
                {children}
                <Footer />
            </div>
        </>
    )
}