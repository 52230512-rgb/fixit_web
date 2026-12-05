export function createMessage({role, text, image = null, ...extra}) {
    return{
        id: crypto.randomUUID(),
        role,
        text,
        image,
        ...extra,
    }
}

export function createConversation (firstMessage = null){
    const now = DataTransfer.now()
    return{
        id: crypto.randomUUID(),
        createAt: now,
        updatedAt: now,
        messages : firstMessage ? [firstMessage] : [],
    }
}

export function getConversationTitle(conversation, fallback){
    const first = conversation.messages[0]
    if(!first) return fallback
    return first.text.length > 40 ? first.text.slice(0,40)+ '...' : first.text
}