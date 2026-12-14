'use client';

import dynamic from 'next/dynamic';

const BookBoard = dynamic (()=>import('@/components/BookCard'),{
    ssr: false,
    loading:()  => <p className='empty'>책장을 불러오는 중...</p>
});

export default function BookBoardNoSSR({books}){
    return <BookBoard books={books}/>
}