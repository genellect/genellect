// Copy and technologies shown on the profile. Each technology is [name, file in assets/stack, link].
const COPY={
  intro:'AI-native full-stack developer building production systems across education, AI, and science.',
  detail:'I turn domain problems into working products—from problem definition and system architecture to implementation, testing, deployment, and operations.',
  about:'I work at the interface of <b>life science, software, and AI</b>, building systems that accelerate discovery, improve how knowledge is shared, and make complex work more intelligent and scalable.',
  research:['I am also a molecular biology researcher studying the molecular mechanisms of ALS/FTD, with a focus on C9orf72-associated neurodegeneration.','I apply software engineering, automation, image analysis, and AI to research and education workflows.']
};

const ROWS=[
  ['Web & Applications',[['Next.js','nextjs','https://nextjs.org/'],['FastAPI','fastapi','https://fastapi.tiangolo.com/'],['.NET','dotnet','https://dotnet.microsoft.com/']]],
  ['Data & Backend',[['PostgreSQL','postgresql','https://www.postgresql.org/'],['Supabase','supabase','https://supabase.com/']]],
  ['Languages',[['TypeScript','typescript','https://www.typescriptlang.org/'],['Python','python','https://www.python.org/'],['C#','csharp','https://learn.microsoft.com/en-us/dotnet/csharp/']]],
  ['Machine Learning',[['PyTorch','pytorch','https://pytorch.org/'],['TensorFlow','tensorflow','https://www.tensorflow.org/'],['Hugging Face','hugging-face','https://huggingface.co/']]],
  ['AI Integration',[['OpenAI API','openai','https://openai.com/api/'],['Anthropic API','anthropic','https://www.anthropic.com/'],['MCP','mcp','https://modelcontextprotocol.io/']]],
  ['Cloud Platforms',[['Google Cloud','google-cloud','https://cloud.google.com/'],['AWS','aws','https://aws.amazon.com/'],['Cloudflare','cloudflare','https://www.cloudflare.com/'],['Modal','modal','https://modal.com/']]],
  ['Infrastructure',[['Docker','docker','https://www.docker.com/'],['nginx','nginx','https://nginx.org/'],['Terraform','terraform','https://developer.hashicorp.com/terraform']]],
  ['Quality & Delivery',[['GitHub Actions','github-actions','https://github.com/features/actions'],['Playwright','playwright','https://playwright.dev/']]],
  ['3D & Motion',[['Three.js','threejs','https://threejs.org/'],['Blender','blender','https://www.blender.org/'],['Remotion','remotion','https://www.remotion.dev/']]]];

const BIO=['Bioimage Analysis',[['Fiji','fiji','https://fiji.sc/'],['Cellpose','cellpose','https://www.cellpose.org/'],['StarDist','stardist','https://github.com/stardist/stardist']]];

module.exports={COPY,ROWS,BIO};
