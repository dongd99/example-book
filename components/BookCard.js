export default function BookCard({
    id, title, author, pages=100, desc,
    rating=5, isReading = false, isBest=false, category,
    isLike = false,
    onToggleRead, onChangeRating, onToggleLike
}){
    return(
        <div className='card'>
            <h3>{title}
                {isBest&&<span className="badge">BEST</span>}
            </h3>
            <p>{author}</p>
            <p className="ratio">
                {[1,2,3,4,5].map((n)=>(
                    <button key={n} className="star" onClick={()=>onChangeRating(id, n)}>
                        {n<=rating ? '★' : '☆'}
                    </button>
                ))}
            </p>
            {isReading?<p>✅ 다 읽음</p>: <p>📖 읽는 중</p>}
            <div className="card-actions">
                <button className={isReading ? 'read-btn done' : 'read-btn'} onClick={()=>onToggleRead(id)}>
                    {isReading ? '안 읽음' : '읽음'}
                </button>
                <button className={isLike ? 'like-btn on' : 'like-btn'} onClick={()=>onToggleLike(id)}>
                    {isLike ? '❤️ 관심 책' : '🤍 관심 책'}
                </button>
            </div>
        </div>
    )
}
