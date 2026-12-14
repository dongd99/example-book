import Link from "next/link";

export default function Header(){
    return(
        <header className="site-header">
            <Link href="/" className="logo">동동쓰 책방</Link>
            <nav>
                <Link href="/book">책방</Link>  
                <Link href="/about">소개</Link> 
            </nav>
        </header>
    )
}