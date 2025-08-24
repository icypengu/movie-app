import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import {
  TextInput as RNTextInput,
  TouchableOpacity,
  type TextInputProps as RNTextInputProps,
} from "react-native";
import { StyleSheet, useUnistyles } from "react-native-unistyles";

import { Stack } from "../layout/Stack";
import { Icon, type IconName } from "./Icon";
import { Typography } from "./Typography";

export type InputProps = Omit<RNTextInputProps, "onChange"> & {
  value: string;
  onChange: (val: string) => void;
  icon?: IconName;
  isRequired?: boolean;
  isValid?: boolean;
  isDisabled?: boolean;
  showRequiredAsterisk?: boolean;
  allowSecureTextToggle?: boolean;
  label?: string;
  labelIcon?: IconName;
  message?: string;
  showCharacterLimit?: boolean;
  leftIcon?: IconName;
  rightIcon?: IconName;
  onRightIconPress?: () => void;
  variant?: "outlined" | "filled";
  size?: "sm" | "md" | "lg" | "auto";
};

export const Input = forwardRef<RNTextInput, InputProps>(
  (
    {
      value,
      placeholder = "Type here",
      onChange,
      icon,
      leftIcon,
      rightIcon,
      onRightIconPress,
      isRequired = false,
      isValid = true,
      isDisabled = false,
      showRequiredAsterisk = true,
      secureTextEntry,
      allowSecureTextToggle = !!secureTextEntry,
      showCharacterLimit = false,
      maxLength = 200,
      label,
      labelIcon,
      message,
      variant = "outlined",
      size = "auto",
      style,
      onBlur,
      onFocus,
      multiline = false,
      returnKeyType = "done",
      accessibilityRole,
      accessibilityLabel,
      accessibilityHint,
      ...rest
    }: InputProps,
    ref,
  ) => {
    const { theme } = useUnistyles();
    const [secureTextVisible, setSecureTextVisible] = useState(false);
    const [isFocused, setFocused] = useState(false);
    const [characterCount, setCharacterCount] = useState(value?.length || 0);

    const inputRef = useRef<RNTextInput>(null);
    useImperativeHandle(ref, () => inputRef.current as RNTextInput);

    // Auto-size logic based on phone screen size
    const screenWidth = 375; // Default fallback
    const isSmallPhone = screenWidth < 375;
    const isLargePhone = screenWidth >= 414;
    const autoSize =
      size === "auto"
        ? isSmallPhone
          ? "sm"
          : isLargePhone
          ? "lg"
          : "md"
        : size;

    styles.useVariants({
      variant,
      size: autoSize,
      valid: isValid,
      disabled: isDisabled,
      focused: isFocused,
      hasLeftIcon: !!(leftIcon || icon),
      hasRightIcon: !!(rightIcon || allowSecureTextToggle),
    });

    function handleCancel() {
      onChange("");
      inputRef.current?.blur();
    }

    function handleFocus(e: any) {
      setFocused(true);
      if (onFocus) onFocus(e);
    }

    function handleBlur(e: any) {
      setFocused(false);
      if (onBlur) onBlur(e);
    }

    function handleChangeText(val: string) {
      if (showCharacterLimit && maxLength && val.length > maxLength) {
        val = val.substring(0, maxLength);
      }
      setCharacterCount(val.length);
      onChange(val);
    }

    function handleRightIconPress() {
      if (allowSecureTextToggle) {
        setSecureTextVisible(prev => !prev);
      } else if (onRightIconPress) {
        onRightIconPress();
      } else if (value) {
        handleCancel();
      }
    }

    return (
      <Stack direction="vertical" spacing="md">
        {label && (
          <Stack direction="horizontal" spacing="xs" align="center">
            {labelIcon && (
              <Icon
                name={labelIcon}
                size="sm"
                color={theme.colors.textPrimary}
              />
            )}
            <Typography
              variant="body2"
              style={{ color: theme.colors.textPrimary }}
              numberOfLines={1}
              accessibilityLabel={`Label for ${label} input`}
              accessibilityHint={`Double tap to edit ${label}`}
            >
              {label}
            </Typography>
            {isRequired && showRequiredAsterisk && (
              <Typography
                variant="body2"
                style={{ color: theme.colors.error }}
                accessibilityLabel="Required field indicator"
                accessibilityHint="This field is marked as required"
              >
                *
              </Typography>
            )}
          </Stack>
        )}

        {showCharacterLimit && isFocused && (
          <Stack
            direction="horizontal"
            spacing={0}
            style={styles.characterCount}
            accessibilityLabel="Character count"
            accessibilityHint={`Number of characters entered in the input field: currently ${characterCount} out of ${maxLength}`}
          >
            <Typography variant="caption" weight="bold">
              {characterCount}
            </Typography>
            <Typography variant="caption"> / {maxLength}</Typography>
          </Stack>
        )}

        <Stack
          style={styles.inputWrapper}
          direction="horizontal"
          spacing="xs"
          align="center"
        >
          {(leftIcon || icon) && (
            <Icon
              name={(leftIcon || icon) as IconName}
              size="sm"
              color={theme.colors.textSecondary}
            />
          )}

          <RNTextInput
            {...rest}
            ref={inputRef}
            value={value}
            placeholder={placeholder}
            onChangeText={isDisabled ? undefined : handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            autoCapitalize="none"
            underlineColorAndroid="transparent"
            secureTextEntry={
              allowSecureTextToggle ? !secureTextVisible : secureTextEntry
            }
            returnKeyType={returnKeyType}
            editable={!isDisabled}
            selectTextOnFocus={!isDisabled}
            multiline={multiline}
            maxLength={maxLength}
            style={[styles.input, style]}
            placeholderTextColor={theme.colors.textTertiary}
            accessibilityRole={accessibilityRole ?? "text"}
            accessibilityLabel={
              accessibilityLabel ?? `${label ?? "text"} input field`
            }
            accessibilityHint={
              accessibilityHint ?? `Enter your ${label ?? "text"} here`
            }
            accessibilityState={{ disabled: isDisabled }}
          />

          {(rightIcon || allowSecureTextToggle || value) && (
            <TouchableOpacity
              onPress={handleRightIconPress}
              accessible
              accessibilityRole="button"
              accessibilityLabel={
                allowSecureTextToggle
                  ? `Toggle visibility`
                  : rightIcon
                  ? `Right icon button`
                  : `Clear input`
              }
              accessibilityHint={
                allowSecureTextToggle
                  ? secureTextVisible
                    ? `Hide text by toggling visibility`
                    : `Show text by toggling visibility`
                  : rightIcon
                  ? `Double tap to perform action`
                  : `Double tap to clear the input`
              }
              disabled={!value && !rightIcon && !allowSecureTextToggle}
            >
              {allowSecureTextToggle ? (
                secureTextVisible ? (
                  <Icon
                    name="Eye"
                    size="sm"
                    color={theme.colors.textSecondary}
                  />
                ) : (
                  <Icon
                    name="EyeOff"
                    size="sm"
                    color={theme.colors.textSecondary}
                  />
                )
              ) : rightIcon ? (
                <Icon
                  name={rightIcon}
                  size="sm"
                  color={theme.colors.textSecondary}
                />
              ) : (
                <Icon name="X" size="sm" color={theme.colors.textSecondary} />
              )}
            </TouchableOpacity>
          )}
        </Stack>

        {!!message && (
          <Stack direction="horizontal" spacing="sm" align="center">
            {!isValid && (
              <Icon name="AlertCircle" size="sm" color={theme.colors.error} />
            )}
            <Typography
              variant="caption"
              style={{
                color: isValid ? theme.colors.textPrimary : theme.colors.error,
              }}
              accessibilityHint={
                isValid
                  ? `Informational message for the ${label ?? ""} input field`
                  : `This is an error message for the ${
                      label ?? ""
                    } input field`
              }
            >
              {message}
            </Typography>
          </Stack>
        )}
      </Stack>
    );
  },
);

Input.displayName = "Input";

const styles = StyleSheet.create(theme => ({
  inputWrapper: {
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    variants: {
      variant: {
        outlined: {
          backgroundColor: "transparent",
        },
        filled: {
          backgroundColor: theme.colors.gray100,
        },
      },
      size: {
        sm: {
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
        },
        md: {
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.md,
        },
        lg: {
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.lg,
        },
      },
      valid: {
        true: { borderColor: theme.colors.border },
        false: { borderColor: theme.colors.error },
      },
      disabled: {
        true: {
          backgroundColor: theme.colors.gray100,
          borderWidth: 0,
          opacity: 0.6,
        },
      },
      focused: {
        true: { borderColor: theme.colors.primary, borderWidth: 2 },
      },
      hasLeftIcon: {
        true: { paddingLeft: theme.spacing.xl },
        false: { paddingLeft: theme.spacing.lg },
      },
      hasRightIcon: {
        true: { paddingRight: theme.spacing.xl },
        false: { paddingRight: theme.spacing.lg },
      },
    },
    compoundVariants: [
      // Filled inputs with error state need different background
      {
        variant: "filled",
        valid: false,
        styles: {
          backgroundColor: theme.colors.error + "10",
        },
      },
      // Compact phones need smaller padding
      {
        size: "sm",
        hasLeftIcon: true,
        styles: {
          paddingLeft: theme.spacing.lg,
        },
      },
      {
        size: "sm",
        hasRightIcon: true,
        styles: {
          paddingRight: theme.spacing.lg,
        },
      },
      // Large inputs with icons on expanded phones need more padding
      {
        size: "lg",
        hasLeftIcon: true,
        styles: {
          paddingLeft: theme.spacing.xxl,
        },
      },
      {
        size: "lg",
        hasRightIcon: true,
        styles: {
          paddingRight: theme.spacing.xxl,
        },
      },
    ],
  },
  input: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSize.md,
    lineHeight: 20,
    flex: 1,
    minHeight: 20,
  },
  characterCount: {
    position: "absolute",
    top: theme.spacing.md,
    right: theme.spacing.xs,
    zIndex: 1,
  },
}));
