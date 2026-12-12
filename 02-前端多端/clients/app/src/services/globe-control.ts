import { ref } from 'vue';

/** 顶栏缩放按钮与地球组件解耦：页面只发请求，地球自己监听。避开放大镜 ref 在 mp 端的调用问题。 */
export const globeZoomSignal = ref(0);
export const globeZoomFactor = ref(1);

export function requestGlobeZoom(factor: number): void {
  globeZoomFactor.value = factor;
  globeZoomSignal.value += 1;
}
