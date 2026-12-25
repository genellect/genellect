// Copy and technologies shown on the profile. Each technology is [name, file in assets/stack, link].
const COPY={
  intro:'AI engineer and IT consultant. I build systems end to end, from business problem to cloud infrastructure.',
  detail:'I lead projects across business and research, and design the cloud architecture myself.',
  about:'I work at the interface of <b>life science, software, and AI</b>, building systems that accelerate discovery, improve how knowledge is shared, and make complex work more intelligent and scalable.',
  research:['Life scientist working across experiment, data, and computation.','I frame the questions, build the systems that test them, and turn complex data into evidence.']
};

const ROWS=[
  ['AI Engineering',[['OpenAI API','openai','https://openai.com/api/'],['Anthropic API','anthropic','https://www.anthropic.com/'],['PyTorch','pytorch','https://pytorch.org/'],['CUDA','nvidia','https://developer.nvidia.com/cuda-zone']]],
  ['Cloud Architecture',[['Google Cloud','google-cloud','https://cloud.google.com/'],['AWS','aws','https://aws.amazon.com/'],['Cloudflare','cloudflare','https://www.cloudflare.com/'],['Terraform','terraform','https://developer.hashicorp.com/terraform']]],
  ['Serverless & Edge',[['Cloud Run','cloud-run','https://cloud.google.com/run'],['Durable Objects','cloudflareworkers','https://developers.cloudflare.com/durable-objects/'],['Cloud Tasks','cloud-tasks','https://cloud.google.com/tasks'],['Modal','modal','https://modal.com/']]],
  ['Data Infrastructure',[['PostgreSQL','postgresql','https://www.postgresql.org/'],['Supabase','supabase','https://supabase.com/'],['Neon','neon','https://neon.com/'],['R2','cloudflare','https://developers.cloudflare.com/r2/']]],
  ['Security & Identity',[['Cloud IAM','cloud-iam','https://cloud.google.com/iam'],['Secret Manager','secret-manager','https://cloud.google.com/security/products/secret-manager'],['CodeQL','github-actions','https://codeql.github.com/'],['Cloudflare Access','cloudflare','https://www.cloudflare.com/zero-trust/products/access/']]],
  ['Platform & Reliability',[['GitHub Actions','github-actions','https://github.com/features/actions'],['Artifact Registry','artifact-registry','https://cloud.google.com/artifact-registry/docs'],['OpenTelemetry','opentelemetry','https://opentelemetry.io/'],['Cloud Monitoring','cloud-monitoring','https://cloud.google.com/monitoring']]]
];

module.exports={COPY,ROWS};
