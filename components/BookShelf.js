'use client';

import { useState, useEffect } from "react";
import Shelf from "@/components/Shelf";
import BookCard from "@/components/BookCard";

const categories = [
  {key:'novel', label:'📖 소설'},
  {key:'asay', label:'✍🏻 에세이'},
  {key:'IT', label:'🖥️ IT'},
  {key:'poem', label:'📃 시'},
]

const STORAGE_KEY = 'dongdong-books';

export default function BookShelf({initialBooks}){
  const [books, setBooks] = useState(()=>{
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialBooks;
  });
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('novel');

  useEffect(()=>{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const onToggleRead = (id) => {
    setBooks(books.map((book)=> book.id===id ? {...book, isReading: !book.isReading} : book));
  }

  const onChangeRating = (id, rating) => {
    setBooks(books.map((book)=> book.id===id ? {...book, rating: rating} : book));
  }

  const onToggleLike = (id) => {
    setBooks(books.map((book)=> book.id===id ? {...book, isLike: !book.isLike} : book));
  }

  const onAdd = (e) => {
    e.preventDefault();
    if(title.trim()==='') return;
    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      rating: 0,
      isReading: false,
      isBest: false,
      isLike: false,
      category: category,
    }
    setBooks([...books, newBook]);
    setTitle('');
    setAuthor('');
    setCategory('novel');
  }

  const total = books.length;
  const readed = books.filter((book)=>book.isReading).length;
  const percent = total===0 ? 0 : Math.round(readed/total*100);
  const liked = books.filter((book)=>book.isLike);

  return (
    <>
      <span className='card'>
        전체 <b>{total}</b>권
      </span>
      <span className='card'>
        다 읽은 책 <b>{readed}</b>권
      </span>
      <span className='card'>
        독서 진행률 <b>{percent}%</b>
      </span>
      <span className='card'>
        관심 책 <b>{liked.length}</b>권
      </span>
      <p className="notice">
        ⭐ 별점 5점 추천: {books.filter((book)=>(book.rating===5)).map((book)=>book.title).join(', ')}
      </p>
      <p className="notice">
        ❤️ 관심 책: {liked.length===0 ? '없음' : liked.map((book)=>book.title).join(', ')}
      </p>

      <form onSubmit={onAdd} className="add-form">
        <input className="search" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="제목"/>
        <input className="search" value={author} onChange={(e)=>setAuthor(e.target.value)} placeholder="저자"/>
        <select className="search" value={category} onChange={(e)=>setCategory(e.target.value)}>
          {categories.map((cat)=>(
            <option key={cat.key} value={cat.key}>{cat.label}</option>
          ))}
        </select>
        <button type="submit" className="add-btn" disabled={title.trim()===''}>추가</button>
      </form>

      {categories.map((cat)=>{
        const items = books.filter((book)=>(book.category === cat.key))
        return (
          <Shelf key={cat.key} title={`${cat.label} (${items.length})`}>
            {items.length===0 ? <p className='empty'>준비중입니다.</p>:
              (items.map((book)=> <BookCard key={book.id} {...book}
                onToggleRead={onToggleRead}
                onChangeRating={onChangeRating}
                onToggleLike={onToggleLike}/>))
            }
          </Shelf>
        )
      })}
    </>
  )
}
