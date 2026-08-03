import { OpenAIEmbeddings } from '@langchain/openai';
import { QdrantVectorStore } from '@langchain/qdrant';
import OpenAI from 'openai'

const client = new OpenAI({
     apiKey: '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',

});
async function query(userQuery){

    //Convert user query to vector embeddings?
      const embeddings = new OpenAIEmbeddings({
        model: 'text-embedding-3-small',
        apiKey: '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',
    });

    //search the vector in the qdrant
    // The vector store
     const vectorStore = await QdrantVectorStore.fromExistingCollection(
        embeddings, // Use this embedding model
        {
            url: 'http://localhost:6333',
            collectionName: 'chaicode-docs',
        },
    );
    // get simialr vectors and chunks?
    const vectorRetriver = vectorStore.asRetriever({ k: 5});
    const result = await vectorRetriver.invoke(userQuery);

    // feed those chunks to llm  model and do a simple chat with {userquery}
    const SYSTEM_PROMPT = `
    You are an expert in answering user query based on the provided context about document.
    Do not answer anything beyond what is not provided.

    Always also answer the user in short and tell on which page number that content is available and also name of the book

    User Documents:
    ${result.map(e => JSON.stringify({bookName: e.metadata.source, pageContent: e.pageContent,pageNumber: e.metadata.loc.pageNumber})).join('\n\n')}
    `;

    const llmResponse = await client.chat.completions.create({
        model: 'gpt-4o',
        messages: [
            { role: 'system', content: SYSTEM_PROMPT},
            {role: 'user', content: userQuery}
        ]

    })

    console.log(`LLM Response:`, llmResponse.choices[0].message.content);
}

query('what is pipeline?');