import Head from "next/head";
import Image from "next/image";
import { Header } from "./components/Header";
import { Create } from "./components/Create";
import { Showdata } from "./components/showdata";

export default function Home() {
  return (
    <>
    
    
    
    <Header />
    <Create />
    <Showdata />
   
    
    
    </>
  );
}
