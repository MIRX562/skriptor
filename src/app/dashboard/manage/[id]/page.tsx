import { Suspense } from "react";
import { TranscriptionView } from "@/features/transcribe-manage/ui/transcription-view";
import { TranscriptionViewLoading } from "@/features/transcribe-manage/ui/transcription-view-loading";
import { getLocale } from "@/i18n/locale";
import { getDictionary } from "@/i18n/dictionaries";

export default async function TranscriptionDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<TranscriptionViewLoading />}>
      <DetailContent params={props.params} />
    </Suspense>
  );
}

async function DetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return <TranscriptionView id={id} dict={dict} />;
}
