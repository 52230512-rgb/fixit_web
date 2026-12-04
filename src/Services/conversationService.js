export function createMessage({role, text, image = null}) {
    return{
        id: crypto.randomUUID(),
        role,
        text,
        image,
    }
}

export function createConversation (firstMessage = null){
    return{
        id: crypto.randomUUID(),
        createAt: Date.now(),
        messages : firstMessage ? [firstMessage] : [],
    }
}

export function getConversationTitle(conversation, fallback){
    const first = conversation.messages[0]
    if(!first) return fallback
    return first.text.length > 40 ? first.text.slice(0,40)+ '...' : first.text
}