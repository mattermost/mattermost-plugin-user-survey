// Copyright (c) 2024-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

import type {GroupBase, StylesConfig} from 'react-select';

import type {DropdownOption} from 'components/common/dropdown/dropdown';

const centerChannelBg = 'var(--center-channel-bg, #FFF)';
const centerChannelColor = 'var(--center-channel-color, #3F4350)';
const buttonBg = 'var(--button-bg, #1C58D9)';
const buttonColor = 'var(--button-color, #FFF)';
const centerChannelColorAlpha = (alpha: number) => `rgba(var(--center-channel-color-rgb, 63, 67, 80), ${alpha})`;

// getSelectStyles colours react-select from the theme variables,
// so the dropdowns follow the user's theme in the System Console.
export function getSelectStyles<IsMulti extends boolean>(): StylesConfig<DropdownOption, IsMulti, GroupBase<DropdownOption>> {
    return {
        control: (base, state) => ({
            ...base,
            backgroundColor: centerChannelBg,
            borderColor: state.isFocused ? buttonBg : centerChannelColorAlpha(0.16),
            boxShadow: state.isFocused ? `0 0 0 1px ${buttonBg}` : 'none',
            '&:hover': {
                borderColor: state.isFocused ? buttonBg : centerChannelColorAlpha(0.48),
            },
        }),
        menu: (base) => ({
            ...base,
            backgroundColor: centerChannelBg,
            boxShadow: `0 0 0 1px ${centerChannelColorAlpha(0.16)}, 0 4px 11px rgba(0, 0, 0, 0.1)`,
        }),
        option: (base, state) => {
            let backgroundColor = 'transparent';
            let color = centerChannelColor;
            if (state.isSelected) {
                backgroundColor = buttonBg;
                color = buttonColor;
            } else if (state.isFocused) {
                backgroundColor = centerChannelColorAlpha(0.08);
            }

            return {
                ...base,
                backgroundColor,
                color,
                ':active': {
                    backgroundColor: state.isSelected ? buttonBg : centerChannelColorAlpha(0.16),
                },
            };
        },
        singleValue: (base) => ({
            ...base,
            color: centerChannelColor,
        }),
        multiValue: (base) => ({
            ...base,
            backgroundColor: centerChannelColorAlpha(0.08),
        }),
        multiValueLabel: (base) => ({
            ...base,
            color: centerChannelColor,
        }),
        multiValueRemove: (base) => ({
            ...base,
            color: centerChannelColorAlpha(0.56),
            ':hover': {
                backgroundColor: centerChannelColorAlpha(0.16),
                color: centerChannelColor,
            },
        }),
        input: (base) => ({
            ...base,
            color: centerChannelColor,
        }),
        placeholder: (base) => ({
            ...base,
            color: centerChannelColorAlpha(0.64),
        }),
        indicatorSeparator: (base) => ({
            ...base,
            backgroundColor: centerChannelColorAlpha(0.16),
        }),
        dropdownIndicator: (base, state) => ({
            ...base,
            color: centerChannelColorAlpha(state.isFocused ? 0.56 : 0.32),
            ':hover': {
                color: centerChannelColorAlpha(0.56),
            },
        }),
        clearIndicator: (base, state) => ({
            ...base,
            color: centerChannelColorAlpha(state.isFocused ? 0.56 : 0.32),
            ':hover': {
                color: centerChannelColorAlpha(0.56),
            },
        }),
        loadingIndicator: (base) => ({
            ...base,
            color: centerChannelColorAlpha(0.32),
        }),
        noOptionsMessage: (base) => ({
            ...base,
            color: centerChannelColorAlpha(0.64),
        }),
        loadingMessage: (base) => ({
            ...base,
            color: centerChannelColorAlpha(0.64),
        }),
    };
}
