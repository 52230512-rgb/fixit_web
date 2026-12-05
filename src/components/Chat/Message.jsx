import { Wrench } from 'lucide-react'
import { useLanguage } from '../../Context/context'
import './Message.css'
 
function Message ({message}){
    const {t} = useLanguage()

    if (message.role === 'user'){
        return(
            <div className="message message--user">
                <div className="message__bubble message__bubble--user">
                    {message.image && (
                        <img className="message__image" src={message.image.url} alt={t('imgAlt')}/>
                    )}
                    <div>{message.text}</div>
                </div>
            </div>
        )
    }
    return(
        <div className="message message__bot">
            <div className="message__avatar" aria-hidden = "true">
                <Wrench size={18}/>
            </div>
            <div className="message__bubble message__bubble--bot">{message.text}</div>
        </div>
    )
}
export default Message