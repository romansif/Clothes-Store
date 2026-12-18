import { nextTick } from "vue";

import { useMessagePhotosStore } from "@/widgets/chat-window";

const THRESHOLD = 400;

export const useMessageList = () => {
  const store = useMessagePhotosStore();

  const getEl = () => store.list?.$el;

  const onScroll = () => {
    const el = getEl();
    if (!el) return;

    const distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    store.showJump = distanceToBottom > THRESHOLD;
  };

  const scrollToBottom = async () => {
    await nextTick();
    const el = getEl();
    el?.scrollTo({ top: el.scrollHeight });
  };

  const setList = (el: unknown) => {
    store.list = el as { $el: HTMLElement } | null;
  };

  return {
    onScroll,
    scrollToBottom,
    setList,
  };
};
