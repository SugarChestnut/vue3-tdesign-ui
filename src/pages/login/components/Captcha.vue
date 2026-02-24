<template>
    <t-dialog
        header="请完成安全验证"
        :footer="false"
        :visible="visible"
        close-on-esc-keydown
        width="auto"
        mode="modeless"
        destroy-on-close
    >
        <slide-captcha-vue
            ref="slideCaptchaRef"
            mode="embed"
            :request="fetchImage"
            :bgSize="{ width: 320, height: 160 }"
            :puzzleSize="{ width: 48, height: 160 }"
            :onVerify="verify"
        />
    </t-dialog>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { request } from '@/utils/request';
import { base64 } from '@/utils/base64';

import { applyPureReactInVue } from 'veaury';
import SliderCaptcha from 'rc-slider-captcha';
import type { VerifyParam, ActionType } from 'rc-slider-captcha';
import { reverse } from 'lodash';

const visible = ref(false);
const username = defineModel('username');
const password = defineModel('password');
const code = ref('');

// 组件适配
const SlideCaptchaVue = applyPureReactInVue(SliderCaptcha);
const slideCaptchaRef = ref(null);
const bgSize = ref({});
const puzzleSize = ref({});

const verify = (data: VerifyParam) => {
    console.log(data.sliderOffsetX);
    console.log(username.value);
    console.log(password.value);
    return new Promise((resolve, reject) => {
        resolve('');
    });
};

const fetchImage = (): Promise<{ bgUrl: string; puzzleUrl: string }> => {
    return new Promise((resolve, reject) => {
        request
            .get({ url: '/captcha/slide' })
            .then((res) => {
                bgSize.value = {
                    width: res.bgWidth,
                    height: res.bgHeight,
                };
                puzzleSize.value = {
                    width: res.puzzleWidth,
                    height: res.puzzleHeight,
                };
                code.value = res.code;
                return resolve({
                    bgUrl: base64.toBlobUrl(res.bgImg),
                    puzzleUrl: base64.toBlobUrl(res.puzzleImg),
                });
            })
            .catch((e) => {
                reject(e);
            });
    });
};

const show = () => {
    visible.value = true;
};

defineExpose({
    show,
});
</script>
