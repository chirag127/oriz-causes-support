import { Button } from '@chirag127/oriz-shell/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@chirag127/oriz-shell/ui/card';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@chirag127/oriz-shell/ui/sheet';

export interface TocItem {
  id: string;
  label: string;
}

function TocLinks({ toc, closeOnClick }: { toc: TocItem[]; closeOnClick?: boolean }) {
  return (
    <nav aria-label="On this page">
      <ul className="grid gap-1">
        {toc.map(t => {
          const link = (
            <Button asChild variant="ghost" size="sm" className="w-full justify-start">
              <a href={`#${t.id}`}>{t.label}</a>
            </Button>
          );
          return <li key={t.id}>{closeOnClick ? <SheetClose asChild>{link}</SheetClose> : link}</li>;
        })}
      </ul>
    </nav>
  );
}

export default function SideNav({ toc }: { toc: TocItem[] }) {
  return (
    <>
      <div className="mb-4 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Contents</Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription>Jump to a section of this page.</SheetDescription>
            </SheetHeader>
            <div className="px-4">
              <TocLinks toc={toc} closeOnClick />
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <aside aria-label="Support navigation" className="hidden w-64 shrink-0 self-start lg:block">
        <Card size="sm">
          <CardHeader>
            <CardTitle>On this page</CardTitle>
          </CardHeader>
          <CardContent>
            <TocLinks toc={toc} />
          </CardContent>
        </Card>
      </aside>
    </>
  );
}
