import {OpenAI} from 'openai'

const client = new OpenAI({
    apiKey: ''
});

client.chat.completions.create({
    messages: [{role: 'user', content: 'Hello, How are you?'}]
}).then(response => {
    console.log(response.choices[0].message.content);
});
