import { ArrowUpRight, CircleDashed, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { featurePages } from "@/data/mock-data";

export function FeaturePage({ featureKey }: { featureKey: keyof typeof featurePages }) {
  const page = featurePages[featureKey];
  const isKnowledge = featureKey === "knowledge";
  const isAi = featureKey === "ai";

  return (
    <div className="feature-page">
      <header className="feature-hero">
        <div><h1>{page.title}</h1><p>{page.description}</p></div>
        <Badge variant="outline">演示数据</Badge>
      </header>

      {isKnowledge ? (
        <div className="knowledge-search"><Search aria-hidden="true" /><Input aria-label="搜索知识" placeholder="搜索你的知识、标签与笔记…" /><kbd>⌘ K</kbd></div>
      ) : null}

      {isAi ? (
        <Card className="ai-conversation-frame">
          <CardHeader><CardTitle>今天想整理什么？</CardTitle><CardDescription>可以输入任务、支出、饮水或睡眠记录。</CardDescription></CardHeader>
          <CardContent><div className="conversation-empty"><CircleDashed /><p>对话尚未开始</p><small>演示模式，不会调用 DeepSeek 或任何外部服务。</small></div></CardContent>
        </Card>
      ) : null}

      <section className="feature-grid" aria-label={`${page.title}功能框架`}>
        {page.sections.map((section, index) => (
          <Card key={section.title} className={index === 0 ? "feature-card featured" : "feature-card"}>
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.description}</CardDescription>
              <CardAction><Button variant="ghost" size="icon" aria-label={`打开${section.title}`}><ArrowUpRight /></Button></CardAction>
            </CardHeader>
            <CardContent>
              {section.value ? <strong className="feature-value">{section.value}</strong> : null}
              {section.status ? <Badge variant="secondary">{section.status}</Badge> : null}
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
