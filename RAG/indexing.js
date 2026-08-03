import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { OpenAIEmbeddings } from '@langchain/openai';
import { QdrantVectorStore } from '@langchain/qdrant';

async function generateVectorEmbeddingsForFile(filepath) {
    //Load the PDF content as document
    const loader = new PDFLoader(filepath);
    const document = await loader.load(); //Already chunks data page by page



    //Initalize the embedding model
    const embeddings = new OpenAIEmbeddings({
        model: 'text-embedding-3-small',
        apiKey: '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',
    });

    const vectorStore = await QdrantVectorStore.fromExistingCollection(
        embeddings, // Use this embedding model
        {
            url: 'http://localhost:6333',
            collectionName: 'chaicode-docs',
        },
    );

   await vectorStore.addDocuments(document);
   console.log(`All the documents are indexed...`);
}

generateVectorEmbeddingsForFile('dsa.pdf');