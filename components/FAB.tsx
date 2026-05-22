import { Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

interface Props {
    label: string;
    position?: "left" | "right";
    color?: string;
    // Actions
    onPress?: () => void;
    onLongPress?: () => void;
}

// 2
export default function FAB({
    label,
    position = "right",
    color = "#007AFF",
    onPress,
    onLongPress,
}: Props) {
    return (
        // 3
        <Pressable
            // 4
            style={(pressed) => [
                styles.floattingButton,
                { backgroundColor: color },
                position === "right" ? styles.positionRight : styles.positionLeft,
                pressed ? { opacity: 0.7 } : { opacity: 1 },
            ]}
            onPress={onPress}
            onLongPress={onLongPress}
        >
		        {/* 5 */}
            <Text style={{ color: "white", fontSize: 20 }}>{label}</Text>
        </Pressable>
    )
}

// 6
const styles = StyleSheet.create({
    floattingButton: {
        position: "absolute",
        bottom: 20,
        borderRadius: 15,
        padding: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        elevation: 3,
    },
    positionRight: {
        right: 20,
    },
    positionLeft: {
        left: 20,
    },
});
