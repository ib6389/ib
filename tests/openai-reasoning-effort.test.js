import { describe, expect, test } from '@jest/globals';

import {
    getOpenAIReasoningEffort,
    getOpenRouterReasoningEffort,
    OPENAI_XHIGH_REASONING_EFFORT_MODELS,
    OPENROUTER_OPENAI_XHIGH_REASONING_EFFORT_MODELS,
} from '../src/constants.js';

describe('getOpenAIReasoningEffort', () => {
    test('maps Maximum to xhigh for OpenAI GPT models that support it', () => {
        for (const model of OPENAI_XHIGH_REASONING_EFFORT_MODELS) {
            expect(getOpenAIReasoningEffort(model, 'max')).toBe('xhigh');
        }
    });

    test('keeps Maximum mapped to high for earlier OpenAI reasoning models', () => {
        expect(getOpenAIReasoningEffort('gpt-5', 'max')).toBe('high');
        expect(getOpenAIReasoningEffort('gpt-5.1', 'max')).toBe('high');
    });

    test('keeps fixed effort overrides and unsupported models unchanged', () => {
        expect(getOpenAIReasoningEffort('gpt-5.3-chat-latest', 'max')).toBe('medium');
        expect(getOpenAIReasoningEffort('gpt-4o', 'max')).toBeUndefined();
    });

    test('maps Maximum to xhigh for newer documented OpenAI GPT variants', () => {
        expect(getOpenAIReasoningEffort('gpt-5.2-codex', 'max')).toBe('xhigh');
        expect(getOpenAIReasoningEffort('gpt-5.3-codex', 'max')).toBe('xhigh');
        expect(getOpenAIReasoningEffort('gpt-5.4-pro', 'max')).toBe('xhigh');
        expect(getOpenAIReasoningEffort('gpt-5.4-pro-2026-03-05', 'max')).toBe('xhigh');
    });
});

describe('getOpenRouterReasoningEffort', () => {
    test('maps Maximum to xhigh for OpenRouter-hosted OpenAI GPT models that support it', () => {
        for (const model of OPENROUTER_OPENAI_XHIGH_REASONING_EFFORT_MODELS) {
            expect(getOpenRouterReasoningEffort(model, 'max')).toBe('xhigh');
        }
    });

    test('keeps Maximum mapped to high for other OpenRouter models', () => {
        expect(getOpenRouterReasoningEffort('openai/gpt-5.1', 'max')).toBe('high');
        expect(getOpenRouterReasoningEffort('anthropic/claude-opus-4.7', 'max')).toBe('high');
    });

    test('keeps explicit OpenRouter reasoning efforts unchanged', () => {
        expect(getOpenRouterReasoningEffort('openai/gpt-5.4-mini', 'high')).toBe('high');
        expect(getOpenRouterReasoningEffort('openai/gpt-5.4-mini', 'minimal')).toBe('minimal');
    });

    test('maps Maximum to xhigh for newer OpenRouter-hosted OpenAI reasoning models', () => {
        expect(getOpenRouterReasoningEffort('openai/gpt-5.3-codex', 'max')).toBe('xhigh');
        expect(getOpenRouterReasoningEffort('openai/gpt-5.4-image-2', 'max')).toBe('xhigh');
    });
});
