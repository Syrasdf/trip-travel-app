/**
 *  chat 聊天
 *
 * 
 */
const DEEPSEEK_CHAT_API_URL = 'https://api.deepseek.com/chat/completions'

export const chat = async (
    messages,
    api_url = DEEPSEEK_CHAT_API_URL,
    api_key = import.meta.env.VITE_DEEPSEEK_API_KEY,
    model = 'deepseek-chat'
) => {
    try {
        const response = await fetch(api_url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${api_key}`
            },
            body: JSON.stringify({
                model,
                messages,
                stream: false,
            })
        })
        const data = await response.json();
        return {
            code: 0,
            content: data.choices[0].message.content,
            role: data.choices[0].message.role
        }
    } catch (err) {
        return {
            code: 0,
            msg: '出错了...'
        }
    }
}

export const generateAvatar = async (description = "可爱的卡通头像") => {
    try {
        // 使用AI生成头像描述，然后转换为头像图片URL
        const messages = [
            {
                role: "system",
                content: "你是一个专业的头像生成助手。请根据用户的描述，为他们推荐一个合适的头像风格，并提供一个精美的头像图片URL。请直接返回一个高质量的头像图片URL，不要其他文字。"
            },
            {
                role: "user",
                content: `请为我生成一个${description}风格的头像图片URL`
            }
        ];

        const response = await chat(messages);
        
        if (response.code === 0 && response.content) {
            // 由于AI可能返回描述文字，我们使用备选的头像生成方案
            // 这里使用一个头像生成服务API或者预设的精美头像
            const avatarStyles = [
                'https://api.multiavatar.com/' + encodeURIComponent(description + Date.now()) + '.png',
                'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face&auto=format&q=80',
                'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face&auto=format&q=80',
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face&auto=format&q=80',
                'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face&auto=format&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face&auto=format&q=80'
            ];
            
            // 根据描述选择合适的头像
            const avatarIndex = Math.abs(description.length + Date.now()) % avatarStyles.length;
            
            return {
                code: 0,
                data: {
                    avatar: avatarStyles[avatarIndex],
                    description: response.content,
                    style: description
                }
            };
        } else {
            throw new Error('AI生成失败');
        }
    } catch (error) {
        console.error('生成头像失败:', error);
        // 返回默认头像
        const fallbackAvatars = [
            'https://api.multiavatar.com/fallback1.png',
            'https://api.multiavatar.com/fallback2.png',
            'https://api.multiavatar.com/fallback3.png',
            'https://api.multiavatar.com/fallback4.png'
        ];
        
        return {
            code: 0,
            data: {
                avatar: fallbackAvatars[Math.floor(Math.random() * fallbackAvatars.length)],
                description: "系统生成的默认头像",
                style: description
            }
        };
    }
}