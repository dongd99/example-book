import BookShelfNoSSR from "@/components/BookShelfNoSSR"
import books from "@/data/books"

export default function Home() {
  return (
    <main>
    <h1>📚 동동쓰 책장</h1>
    <BookShelfNoSSR books={books}/>
    </main>
  );
}
