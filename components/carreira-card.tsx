import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Carreira } from '@/content/types';

const demandaLabel: Record<string, string> = {
  alta: 'Alta demanda',
  media: 'Demanda média',
  nicho: 'Nicho',
};

const demandaVariant: Record<string, 'default' | 'secondary' | 'outline'> = {
  alta: 'default',
  media: 'secondary',
  nicho: 'outline',
};

export function CarreiraCard({ carreira }: { carreira: Carreira }) {
  return (
    <Link href={`/carreira/${carreira.slug}`} className="group block">
      <Card className="h-full transition-shadow group-hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-sm font-medium group-hover:text-primary">
              {carreira.nome}
            </CardTitle>
            <Badge variant={demandaVariant[carreira.demanda]} className="shrink-0 text-xs">
              {demandaLabel[carreira.demanda]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{carreira.resumo}</p>
          {carreira.faixaSalarialBR && (
            <p className="mt-2 text-xs text-muted-foreground">{carreira.faixaSalarialBR}</p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
