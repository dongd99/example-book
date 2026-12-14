'use client';

import {useState, useEffect} from "react";
import BookCard from '@/components/BookCard';
import {ST} from "next/dist/shared/lib/utils";

const categories=[
    {key: 'all', label: '전체'},
    {key: 'novel', label: '소설'},
    {key:'asay', label:'에세이'},
    {key:'IT', label:'IT'},
    {key: 'poem', label:'시'},
]

const STORAGE_KEY='dongdong-lib';

export default function BookBoard({books}){
    const [keyword, setKeyword] = useState('');
    const [category, setCategory] = useState('all');
    const [cart, setCart] = useState(()=>{
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    const [onlyAvailable, setOnlyAvailable] = useState(false);

    const totalAvail = 
    useEffect(()=>{
        document.title = totalQty
    })
}