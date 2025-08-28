import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import {Loja} from "./loja";
import {Cabecalho} from "./cabecalho";
import {Menu} from "./menu"
import {Rodape} from "./rodape"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (

    <main>
          <Cabecalho></Cabecalho>
          
          <div className="corpo-site">
                <hgroup className="home">
                   <h3>um exemplo</h3>
                </hgroup>
          </div>

          <div className="imagem">

        <img src="https://d2r9epyceweg5n.cloudfront.net/stores/001/116/055/rte/Conhec%CC%A7a%20a%20histo%CC%81ria%20do%20Rolex.jpeg" alt="" />

          </div>



    </main>
  );
}