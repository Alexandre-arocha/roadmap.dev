import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  IconCode,
  IconChartDots,
  IconServer,
  IconShieldLock,
  IconCheckbox,
  IconPalette,
  IconUsers,
  IconCpu,
} from '@tabler/icons-react';
import type { Area } from '@/content/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconeMap: Record<string, React.ComponentType<any>> = {
  code: IconCode,
  'chart-dots': IconChartDots,
  server: IconServer,
  'shield-lock': IconShieldLock,
  checkbox: IconCheckbox,
  palette: IconPalette,
  users: IconUsers,
  cpu: IconCpu,
};

export function AreaCard({ area }: { area: Area }) {
  const Icon = iconeMap[area.icone] ?? IconCode;

  return (
    <Link href={`/area/${area.slug}`} className="group block">
      <Card className="h-full transition-shadow group-hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon size={22} aria-hidden="true" />
          </div>
          <CardTitle className="text-base">{area.nome}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-3 text-sm text-muted-foreground">{area.descricao}</p>
          <p className="text-xs text-muted-foreground">
            {area.carreiras.length} carreira{area.carreiras.length !== 1 ? 's' : ''}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
