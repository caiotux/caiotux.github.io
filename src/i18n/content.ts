
export const LANGS = ["en", "pt"] as const;
export type Lang = (typeof LANGS)[number];

export const WHATSAPP_NUMBER = "5571986286185";

export interface ListItem {
  num: string;
  title: string;
  desc: string;
}

export interface StackGroup {
  group: string;
  items: string[];
}

export interface Copy {
  nav: { about: string; services: string; stack: string; contact: string };
  hero: { line1: string; line2: string; sub: string; cta: string };
  lifecycle: { label: string };
  about: { label: string; title: string; p1: string; p2: string };
  services: { label: string; title: string };
  stack: { label: string; title: string };
  contact: { line1: string; line2: string; sub: string; cta: string };
  footer: { tag: string };
  whatsappMsg: string;
  stageList: ListItem[];
  serviceList: ListItem[];
}

export const CONTENT: Record<Lang, Copy> = {
  en: {
    nav: { about: "About", services: "Services", stack: "Stack", contact: "Contact" },
    hero: {
      line1: "Resilience.",
      line2: "Software lifecycle for your business.",
      sub: "I'm a facilitator. I help companies and people take code from the IDE all the way to production automated infrastructure, fast pipelines, and the confidence to ship.",
      cta: "Talk with Caio",
    },
    lifecycle: { label: "The lifecycle I look after" },
    about: {
      label: "About",
      title: "I turn “it works on my machine” into “it's live, and it stays up.”",
      p1: "I'm Caio a facilitator. My job is to remove friction between writing code and running it in production, so your team can move fast without breaking trust.",
      p2: "I work with startups, independent developers, and small businesses who want serious infrastructure without a big platform team. Automation, observability, and resilience, sized to fit you.",
    },
    services: { label: "Services", title: "What I do across the lifecycle." },
    stack: { label: "Stack", title: "Tools I reach for." },
    contact: {
      line1: "Let's get your code",
      line2: "to production.",
      sub: "Tell me where your software gets stuck. We'll map the path from IDE to production together.",
      cta: "Message me on WhatsApp",
    },
    footer: { tag: "Code → production, without fear." },
    whatsappMsg: "Hi Caio, I'd like to talk about my software lifecycle.",
    stageList: [
      { num: "01", title: "Code", desc: "Clean local setup and conventions the whole team can trust." },
      { num: "02", title: "Build", desc: "Reproducible builds and packaging that never surprise you." },
      { num: "03", title: "Ship", desc: "CI/CD pipelines that deploy in minutes, not afternoons." },
      { num: "04", title: "Run", desc: "Monitoring, alerts, and resilience so it stays up." },
      { num: "05", title: "Improve", desc: "Continuous improvements based on feedback and data." },
    ],
    serviceList: [
      { num: "S1", title: "Automated infrastructure", desc: "Infrastructure as code, repeatable environments, no snowflake servers." },
      { num: "S2", title: "CI/CD pipelines", desc: "Fast, reliable delivery so every commit can safely reach production." },
      { num: "S3", title: "Resilience & observability", desc: "Metrics, logs, and alerts that tell you what's wrong before users do." },
      { num: "S4", title: "Deploy without fear", desc: "Rollbacks, feature flags, and process so releases stop being scary." },
    ],
  },
  pt: {
    nav: { about: "Sobre", services: "Serviços", stack: "Stack", contact: "Contato" },
    hero: {
      line1: "Resiliência.",
      line2: "Ciclo de vida de software para o seu negócio.",
      sub: "Sou um facilitador. Ajudo empresas e pessoas a tirar o código do código até a produção — infraestrutura automatizada, pipelines rápidos e a confiança para entregar.",
      cta: "Falar com o Caio",
    },
    lifecycle: { label: "O ciclo que eu cuido" },
    about: {
      label: "Sobre",
      title: "Eu transformo “funciona na minha máquina” em “está no ar, e continua de pé.”",
      p1: "Sou o Caio um facilitador. Meu trabalho é tirar o atrito entre escrever código e rodá-lo em produção, para o seu time ir rápido sem perder a confiança.",
      p2: "Trabalho com startups, desenvolvedores independentes e pequenas empresas que querem infraestrutura de verdade sem um time enorme de plataforma. Automação, observabilidade e resiliência, no tamanho certo pra você.",
    },
    services: { label: "Serviços", title: "O que eu faço ao longo do ciclo." },
    stack: { label: "Stack", title: "Ferramentas que eu uso." },
    contact: {
      line1: "Vamos levar seu código",
      line2: "até a produção.",
      sub: "Me conta onde seu software trava. A gente mapeia o caminho da IDE até a produção juntos.",
      cta: "Me chamar no WhatsApp",
    },
    footer: { tag: "Código → produção, sem medo." },
    whatsappMsg: "Oi Caio, quero falar sobre o ciclo de vida do meu software.",
    stageList: [
      { num: "01", title: "Código", desc: "Setup local limpo e convenções em que o time inteiro confia." },
      { num: "02", title: "Build", desc: "Builds reproduzíveis e empacotamento com segurança e versionamento." },
      { num: "03", title: "Deploy", desc: "Pipelines de CI/CD que entregam em minutos, performance e flexibilidade." },
      { num: "04", title: "Operação", desc: "Monitoramento, alertas e resiliência para rodar 24/7." },
      { num: "05", title: "Evolução", desc: "Melhorias contínuas baseadas em feedback e dados." },
    ],
    serviceList: [
      { num: "S1", title: "Infraestrutura automatizada", desc: "Infraestrutura como código, ambientes repetíveis, sem servidor improvisado." },
      { num: "S2", title: "Pipelines de CI/CD", desc: "Entrega rápida e confiável pra cada commit chegar seguro à produção." },
      { num: "S3", title: "Resiliência & observabilidade", desc: "Métricas, logs e alertas que avisam o problema antes do usuário." },
      { num: "S4", title: "Deploy sem medo", desc: "Rollbacks, feature flags e processo pra release deixar de ser assustador." },
    ],
  },
};

export const STACK: StackGroup[] = [
  { group: "Cloud & infra", items: ["AWS", "GCP", "Terraform", "Cloudflare"] },
  { group: "Containers", items: ["Docker", "Kubernetes", "Helm"] },
  { group: "CI/CD", items: ["GitHub Actions", "GitLab CI", "ArgoCD"] },
  { group: "Observability", items: ["Prometheus", "Grafana", "OpenTelemetry",] },
];

export function buildWaLink(msg: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export function getByPath(obj: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<any>((acc, key) => (acc == null ? acc : acc[key]), obj);
}
