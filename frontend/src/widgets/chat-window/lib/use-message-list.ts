import { nextTick, ref } from "vue";

export const list = ref<{ $el: HTMLElement } | null>(null);
export const showJump = ref(false);

const THRESHOLD = 400;

export const getEl = () => list.value?.$el;

export const onScroll = () => {
  const el = getEl();
  if (!el) return;

  const distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
  showJump.value = distanceToBottom > THRESHOLD;
};

export const scrollToBottom = async () => {
  await nextTick();
  const el = getEl();
  el?.scrollTo({ top: el.scrollHeight });
};

export const setList = (el: unknown) => {
  list.value = el as { $el: HTMLElement } | null;
};
