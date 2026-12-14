import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import books from "@/data/books"
import { getBook } from "@/app/lib/books";

export function generateStaticParams(){
    return books.map((book)=>({id: String(book.id)}));
}

export async function generateMetadata({params}){
    const {id} = await params;
    const book = await getBook(id);
    return {title : book ? book.name : '없는 책'};
}

export default function BookDetailPage({params}){
    return(
        <main>
            <Link href="/" className="back">←</Link>
            <Suspense fallback={<p className="loading">불러오는 중...</p>}>
                <BookDetail params={params}></BookDetail>
            </Suspense>
        </main>
    )
}

async function BookDetail({params}){
    const {id} = await params;
    const book = await getBook(id);
    if(!book)notFound();
    return (
        <article className="detail">
            <div className="detail-emoji">{book.emoji}</div>
            <h1>
                {book.name}
                {book.isBest && <span className="badge">BEST</span>}
            </h1>
            <p className="desc">{book.desc}</p>
            {book.isReading ? (
                <p className="soldout-label">다읽음</p>) : (
                    <p className="price">{book.rating.toLocaleString()}</p>
                )}
        </article>
    );
}