// Copy and technologies shown on the profile. Each technology is [name, file in assets/stack, link].
const COPY={
  intro:'AI engineer and IT consultant. I build systems end to end, from business problem to cloud infrastructure.',
  detail:'I lead projects across business and research, and design the cloud architecture myself.',
  about:'I work at the interface of <b>life science, software, and AI</b>, building systems that accelerate discovery, improve how knowledge is shared, and make complex work more intelligent and scalable.',
  research:['Life scientist working across experiment, data, and computation.','I frame the questions, build the systems that test them, and turn complex data into evidence.']
};

const ROWS=[
  ['AI Engineering',[['OpenAI API','openai','https://openai.com/api/'],['Anthropic API','anthropic','https://www.anthropic.com/'],['PyTorch','pytorch','https://pytorch.org/'],['Modal','modal','https://modal.com/']]],
  ['Cloud Platforms',[['AWS','aws','https://aws.amazon.com/'],['Google Cloud','google-cloud','https://cloud.google.com/'],['Cloudflare','cloudflare','https://www.cloudflare.com/'],['Vercel','vercel','https://vercel.com/']]],
  ['Infrastructure',[['Docker','docker','https://www.docker.com/'],['Kubernetes','kubernetes','https://kubernetes.io/'],['Terraform','terraform','https://developer.hashicorp.com/terraform'],['NGINX','nginx','https://nginx.org/']]],
  ['Serverless & Edge',[['AWS Lambda','aws-lambda','https://aws.amazon.com/lambda/'],['Cloud Run','cloud-run','https://cloud.google.com/run'],['Cloudflare Workers','cloudflareworkers','https://workers.cloudflare.com/'],['CloudFront','cloudfront','https://aws.amazon.com/cloudfront/']]],
  ['Data & Storage',[['PostgreSQL','postgresql','https://www.postgresql.org/'],['Redis','redis','https://redis.io/'],['Supabase','supabase','https://supabase.com/'],['Amazon S3','amazon-s3','https://aws.amazon.com/s3/']]]
];

module.exports={COPY,ROWS};
