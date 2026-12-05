import { useEffect, useRef } from 'react'
import { useLanguage } from '../../Context/context'
import Message from './Message'
import './MessageList.css'

function MessageList ({messages}){
    const {t} = useLanguage ()
    const listRef = useRef (null)

    useEffect (() => {
        const list = listRef.current
        list.scrollTo({top: list.scrollHeight, behavior : 'smooth'})   
    }, [messages])
    return(
        <div className="messages" ref={listRef}>
            {messages.length === 0 ? (
                <div className="message__empty">
                    <h2 className="message__empty-title">{t('emptyTitle')}</h2>
                    <p className="message__empty-sub">{t('emptySub')}</p>
                </div>
            ) : (
                messages.map((message) => <Message key={message.id} message={message} />)
            )}
        </div>
    )
}
export default MessageList