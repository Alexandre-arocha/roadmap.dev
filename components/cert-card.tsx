import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { IconExternalLink, IconCertificate } from '@tabler/icons-react';
import type { Certificacao } from '@/content/types';

const nivelLabel: Record<Certificacao['nivel'], string> = {
  iniciante: 'Iniciante',
  associate: 'Associate',
  profissional: 'Profissional',
  expert: 'Expert',
};

const nivelVariant: Record<Certificacao['nivel'], 'default' | 'secondary' | 'outline'> = {
  iniciante: 'secondary',
  associate: 'default',
  profissional: 'default',
  expert: 'default',
};

const formatoLabel: Record<string, string> = {
  prova: 'Prova',
  'curso-certificado': 'Curso + certificado',
  projeto: 'Projeto',
};

export function CertCard({ cert }: { cert: Certificacao }) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <IconCertificate size={16} className="mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true" />
            <CardTitle className="text-sm font-medium leading-snug">{cert.nome}</CardTitle>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">{cert.provedor}</p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge variant={nivelVariant[cert.nivel]} className="text-xs">
            {nivelLabel[cert.nivel]}
          </Badge>
          {(cert.formato ?? cert.tipo) && (
            <Badge variant="outline" className="text-xs">
              {formatoLabel[cert.formato ?? cert.tipo ?? ''] ?? (cert.formato ?? cert.tipo)}
            </Badge>
          )}
          {cert.custoUSD === 0 || cert.custoUSD === undefined ? (
            <Badge variant="secondary" className="text-xs text-green-700 dark:text-green-400">
              Gratuito
            </Badge>
          ) : (
            <Badge variant="outline" className="text-xs">
              ~US$ {cert.custoUSD}
            </Badge>
          )}
        </div>

        {cert.observacao && (
          <p className="text-xs text-muted-foreground">{cert.observacao}</p>
        )}

        <div className="mt-auto">
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            Site oficial
            <IconExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

export function CertBadge({ cert }: { cert: Certificacao }) {
  return (
    <a
      href={cert.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs font-medium hover:bg-muted"
    >
      <IconCertificate size={12} aria-hidden="true" />
      {cert.nome}
      <IconExternalLink size={10} aria-hidden="true" className="text-muted-foreground" />
    </a>
  );
}
