import { useI18n } from '../i18n';
import NotificationCard from './NotificationCard.tsx';

export default function NotificationStrip() {
  const { t } = useI18n();

  const notifications = [
    { type: t.notifications.postPublished, message: t.notifications.postPublishedMsg, channel: 'LinkedIn' },
    { type: t.notifications.trending, message: t.notifications.trendingMsg, channel: 'X' },
    { type: t.notifications.queueReady, message: t.notifications.queueReadyMsg, channel: 'Scheduled' },
  ];

  return (
    <div className="w-full border-t-2 border-b border-navy/10 bg-white overflow-x-auto">
      <div className="flex divide-x divide-gray-200 min-w-max md:min-w-0">
        {notifications.map((notif) => (
          <NotificationCard key={notif.type} {...notif} />
        ))}

        <div className="shrink-0 min-w-[120px] md:flex-1 px-6 py-5 bg-lavender/20 flex flex-col items-center justify-center text-center gap-1">
          <span className="font-heading font-extrabold text-4xl text-navy leading-none">2,400+</span>
          <span className="font-body text-[13px] text-muted leading-tight whitespace-pre-line">
            {t.notifications.postsPublished}
          </span>
        </div>
      </div>
    </div>
  );
}
