import {OpenAI} from 'openai'

const client = new OpenAI({
    apiKey: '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'
});

client.chat.completions.create({
    messages: [{role: 'user', content: 'Hello, How are you?'}]
}).then(response => {
    console.log(response.choices[0].message.content);
});