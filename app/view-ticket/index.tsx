import { AnimatedTimerText } from "@/components/AnimatedDigit";
import { StatusBarBackground } from "@/components/StatusBarBackground";
import { getAfter30DaysDate, getBookingFromDate, getBookingTimerDate } from "@/constant/date";
import Images from "@/constant/image";
import { useStatusBar } from "@/hooks/useStatusBar";
import { FontAwesome6, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Brightness from "expo-brightness";
import { router, useFocusEffect } from "expo-router";
import { usePreventScreenCapture } from "expo-screen-capture";
import { useCallback, useEffect, useRef, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NOTCH_SIZE = 25;
// const BORDER_COLOR = '#F2AC6D';
const BORDER_COLOR = '#dadada';
const BACKGROUND = '#F6F6F6';
const TOTAL_TIME = 5 * 60; // 5 minutes


// --- Diamond watermark pattern ---
const DIAMOND_ICON_SIZE = 85;
const DIAMOND_GAP_X = -30;
const DIAMOND_GAP_Y = -8;
const DIAMOND_ROWS = 10;
const DIAMOND_COLS = 20;


export default function Index() {
    usePreventScreenCapture();
    useStatusBar({ style: 'light' });

    const [sheetOpen, setSheetOpen] = useState(false);
    const bookingDate = getBookingFromDate(new Date(), true);
    const validFrom = getBookingFromDate(new Date(), false);
    const validTill = getAfter30DaysDate(new Date());

    const goBack = () => {
        router.push("/(tabs)/booking/upcoming");
    }

    const savedBrightness = useRef<number | null>(null);
    const isFocusedRef = useRef(false);

    useFocusEffect(
        useCallback(() => {
            isFocusedRef.current = true;

            const enableBrightness = async () => {
                try {
                    // Get current device brightness
                    const currentBrightness =
                        await Brightness.getBrightnessAsync();

                    // Screen may already have been left
                    if (!isFocusedRef.current) {
                        return;
                    }

                    // Save original brightness
                    savedBrightness.current = currentBrightness;

                    console.log(
                        "Original brightness:",
                        currentBrightness
                    );

                    // Increase brightness
                    await Brightness.setBrightnessAsync(1);
                } catch (error) {
                    console.log("Enable brightness error:", error);
                }
            };

            enableBrightness();

            return () => {
                isFocusedRef.current = false;

                const restoreBrightness = async () => {
                    try {
                        if (savedBrightness.current === null) {
                            console.log(
                                "No brightness value to restore"
                            );
                            return;
                        }

                        const brightness =
                            savedBrightness.current;

                        console.log(
                            "Restoring brightness:",
                            brightness
                        );

                        await Brightness.setBrightnessAsync(
                            brightness
                        );

                        savedBrightness.current = null;
                    } catch (error) {
                        console.log(
                            "Restore brightness error:",
                            error
                        );
                    }
                };

                restoreBrightness();
            };
        }, [])
    );

    return (
        <SafeAreaView>
            <StatusBarBackground color="#0066fe" />
            <View className="w-full flex-row items-center pr-4 pl-2.5 py-4 justify-between text-white bg-[#0066fe]" >
                <View className="flex-row items-center gap-5">
                    <FontAwesome6 onPress={goBack} className="p-2 border border-gray-300 rounded-full" name="arrow-left-long" size={18} color="white" />
                    <View className="flex-col items-start gap-1">
                        <Text style={{ fontFamily: "app-regular" }} className="text-white text-lg" >Booking Details</Text>
                        <Text style={{ fontFamily: "app-regular" }} className="text-white text-md" >8778495962</Text>
                    </View>
                </View>
                <MaterialCommunityIcons onPress={() => setSheetOpen(true)} name="invoice-text" size={24} color="white" />
            </View>
            <ScrollView
                // className="flex-1"
                showsVerticalScrollIndicator={true}
                contentContainerStyle={{
                    backgroundColor: "#dadada95",
                    paddingBottom: 20,
                }}
            >
                <View className="p-4 bg-white" >
                    <Text style={{ fontFamily: "app-regular" }} className="text-gray-500 text-[0.9rem]" >Thank You Rahul Singh, Happy Journey !</Text>
                </View>



                <View className='flex flex-row w-full mt-5'>
                    <View className='w-[4%] bg-[#dadadacc] z-50'></View>
                    <View style={styles.card}>

                        <TimerSection />

                        {/* ── Top Section ── */}
                        <View style={styles.topSection}>

                            {/* Row 1: Badge + UTS Code */}

                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.fieldLabel}>Season Ticket</Text>
                                    <Text style={{ ...styles.utsLabel, fontSize: 13, fontFamily: 'app-bold' }}>XA74EDI00C </Text>
                                </View>
                                <View className="flex-row items-center self-start rounded-full bg-green-500/10 px-3 py-1.5">
                                    <View className="mr-2 h-2 w-2 rounded-full bg-green-500" />

                                    <Text className="text-[12px] font-semibold text-green-700">
                                        Active
                                    </Text>
                                </View>
                            </View>

                            {/* Row 3: Source — distance — Destination */}
                            <View style={styles.row}>

                                <View>
                                    <Text style={styles.fieldLabel}>Source</Text>
                                    <Text style={styles.stationText} numberOfLines={1}>
                                        Gummidipundi</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.fieldLabel}>Destination</Text>
                                    <Text
                                        style={[styles.stationText, { textAlign: 'right' }]}
                                        numberOfLines={1}
                                    >
                                        Guindy
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.fieldLabel}>Distance</Text>
                                    <Text style={styles.fieldValue}>63 km</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.fieldLabel}>Booked on</Text>
                                    <Text style={styles.fieldValue}>{bookingDate}</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.fieldLabel}>Ticket Type</Text>
                                    <Text style={styles.fieldValue}>MONTHLY</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.fieldLabel}>Train Types</Text>
                                    <Text style={styles.fieldValue}>ORDINARY</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.fieldLabel}>Class</Text>
                                    <Text style={styles.fieldValue}>SECOND</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.fieldLabel}>Fare</Text>
                                    <Text style={styles.fieldValue}>270.00</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.fieldLabel}>Valid From</Text>
                                    <Text style={styles.fieldValue}>{validFrom}</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.fieldLabel}>Valid Upto</Text>
                                    <Text style={styles.fieldValue}>{validTill}</Text>
                                </View>
                            </View>

                            <View className="w-full flex-row items-center justify-start rounded-xl bg-gray-100 border border-gray-200 p-3">
                                <MaterialCommunityIcons
                                    name="arrow-decision-outline"
                                    size={14}
                                    color="gray"
                                    style={{
                                        transform: [
                                            { rotate: "90deg" },
                                            { scaleY: 1.3 },
                                        ],
                                    }}
                                />

                                <Text className="ml-2 text-[12px] font-semibold text-black">
                                    Via: MSB
                                </Text>
                            </View>
                        </View>

                        {/* ── Divider Row (notches + dashes) ── */}
                        <View style={styles.dividerRow}>
                            {/* Left notch — sits outside the card border */}
                            <View style={[styles.notch, styles.notchLeft]} />

                            {/* Dashed line */}
                            <View className="w-full items-center justify-center">
                                <View className="w-[92%] border-t border-dashed border-[#0066fe]"
                                    style={{ borderTopWidth: 0.8 }} />
                            </View>

                            {/* Right notch */}
                            <View style={[styles.notch, styles.notchRight]} />
                        </View>



                        {/* ── Bottom Section: Actions ── */}
                        <View style={styles.topSection} className="-mt-2">
                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.fieldLabel}>Name</Text>
                                    <Text style={styles.fieldValue}>Rahul Singh</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.fieldLabel}>Age</Text>
                                    <Text style={styles.fieldValue}>24 years</Text>
                                </View>
                            </View>

                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.fieldLabel}>ID Type</Text>
                                    <Text style={styles.fieldValue}>Student Icard</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text style={styles.fieldLabel}>ID Number</Text>
                                    <Text style={styles.fieldValue}>215MCA0061</Text>
                                </View>
                            </View>
                        </View>

                    </View>
                    <View className='w-[4%] bg-[#dadadacc] z-50'></View>
                </View>
                <View className="m-3 flex items-center justify-center p-2 my-4 bg-red-400/15 rounded-2xl">
                    <Text className="text-[red] font-[app-regular] text-[12px] -mb-0.5">Note: This ticket is non refundable. Ticket is stored</Text>
                    <Text className="text-[red] font-[app-regular] text-[12px] -mb-0.5">locally on the device. Please do not change your</Text>
                    <Text className="text-[red] font-[app-regular] text-[12px]">handset or perform fectory reset</Text>
                </View>
                <TouchableOpacity
                    activeOpacity={0.85}
                    className="bg-blue-600 rounded-full py-3 items-center mx-4"
                    onPress={() => router.push("../un-reserved-booking/secondPage")}
                >
                    <Text className="text-white text-lg font-[app-regular]">
                        Upgrade to Superfast
                    </Text>
                </TouchableOpacity>
                <View className="items-center justify-center bg-white my-3 py-4">
                    <View className="w-58 h-58">
                        <Image
                            source={Images.qr}
                            className="w-full h-full"
                            resizeMode="contain"
                        />
                    </View>
                </View>
                <View className="flex items-start justify-center p-4 mb-10 bg-white" >
                    <Text className="font-[app-bold] font-[16px] mb-2">Do you know?</Text>
                    <Text className="font-[app-regular] text-[gray]">IR recover only 57% of cost of travel on an</Text>
                    <Text className="font-[app-regular] text-[gray] mb-2">averge</Text>
                    <Text className="font-[app-regular] text-[gray]">This ticket is booked on a personal user ID</Text>
                    <Text className="font-[app-regular] text-[gray]">it's sale/purchase is an offence u/s 143 of the</Text>
                    <Text className="font-[app-regular] text-[gray] mb-2">Railways Act, 1989</Text>
                    <Text className="font-[app-regular] text-[gray]">For enquiry and integrated railway helpline</Text>
                    <Text className="font-[app-regular] text-[gray]">please dial 139</Text>
                </View>
                <View className="h-20"></View>
            </ScrollView>
        </SafeAreaView>
    )
}


function TimerSection() {

    const [secondsLeft, setSecondsLeft] = useState<number>(TOTAL_TIME);
    const [isRunning, setIsRunning] = useState<boolean>(true);

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setSecondsLeft((prev) => {
                    if (prev <= 1) {
                        if (intervalRef.current) {
                            clearInterval(intervalRef.current);
                        }
                        setIsRunning(false);
                        return 0;
                    }

                    return prev - 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        if (secondsLeft === 0) {
            router.push("/(tabs)/booking/upcoming");
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning]);

    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;

    const progress = (TOTAL_TIME - secondsLeft) / TOTAL_TIME;

    const date = getBookingTimerDate(new Date());




    return (
        <>
            <View
                style={{
                    flexDirection: "row",
                    alignItems: "center",
                    width: "100%",
                    height: 190,
                    backgroundColor: "black",
                    overflow: "hidden",
                    position: "relative", // needed so the watermark can sit behind content
                }}
            >
                {/* Diamond watermark, sits behind everything below */}
                <DiamondWatermark />

                {/* Left Vertical Text */}
                <View
                    style={{
                        width: 40,
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <View
                        style={{
                            transform: [{ rotate: "-90deg" }],
                            width: 190,
                            alignItems: "center",
                            borderBottomWidth: 1.2,
                            borderBottomColor: "#dadada",
                            borderStyle: "dashed",
                            paddingBottom: 6,
                        }}
                    >
                        <Text
                            style={{
                                color: "gray",
                                fontSize: 16,
                                fontWeight: "900",
                                fontFamily: "app-regular",
                                textAlign: "center",
                            }}
                        >
                            INDIAN RAILWAYS
                        </Text>
                    </View>
                </View>

                {/* Center Content */}
                <View
                    style={{
                        flex: 1,
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <Text className="text-lg font-[app-semi-bold] text-center text-[#fff]">
                        Dynamic Preview will closed in
                    </Text>

                    <AnimatedTimerText minutes={minutes} seconds={seconds} />

                    <Text className="text-[0.8rem] font-[app-bold] text-center text-[gray]">
                        Ticket Booking Date & Time
                    </Text>
                    <Text className="text-2xl font-[app-bold] text-center text-[#FFA500]">
                        {date}
                    </Text>
                    <Text className="text-md font-[app-regular] text-center text-[#fff]">
                        R21156
                    </Text>
                    <Text className="text-md font-[app-regular] text-center text-[#fff]">
                        Ticket is Non-Transferable
                    </Text>
                </View>

                {/* Right Vertical Text */}
                <View
                    style={{
                        width: 40,
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    <View
                        style={{
                            transform: [{ rotate: "-90deg" }],
                            width: 190,
                            alignItems: "center",
                            borderTopWidth: 1.2,
                            borderTopColor: "#fff",
                            borderStyle: "dashed",
                            paddingTop: 4,
                        }}
                    >
                        <Text
                            style={{
                                color: "gray",
                                fontSize: 18,
                                fontWeight: "900",
                                fontFamily: "app-bold",
                                textAlign: "center",
                            }}
                        >
                            भारतीय रेल
                        </Text>
                    </View>
                </View>
            </View>

            {/* Progress Bar */}
            <View className="w-full h-1.5 overflow-hidden bg-[#dadada]">
                <View
                    className="h-full bg-[#4fbee6] rounded-full"
                    style={{
                        width: `${progress * 100}%`,
                    }}
                />
            </View>
        </>
    )
}



function DiamondWatermark() {
    return (
        <View
            pointerEvents="none"
            style={[
                StyleSheet.absoluteFill,
                {
                    opacity: 0.08,
                    overflow: "hidden",
                    flexDirection: "column",
                    marginTop: -10
                },
            ]}
        >
            {Array.from({ length: DIAMOND_ROWS }).map((_, rowIndex) => (
                <View
                    key={`row-${rowIndex}`}
                    style={{
                        flexDirection: "row",
                        marginTop: rowIndex === 0 ? 0 : DIAMOND_GAP_Y,
                    }}
                >
                    {Array.from({ length: DIAMOND_COLS }).map((_, colIndex) => (
                        <View
                            key={`diamond-${rowIndex}-${colIndex}`}
                            style={{
                                marginLeft: colIndex === 0 ? 0 : DIAMOND_GAP_X,
                            }}
                        >
                            <MaterialCommunityIcons
                                name="cards-diamond"
                                size={DIAMOND_ICON_SIZE}
                                color="#fff"
                            />
                        </View>
                    ))}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '92%',
        backgroundColor: BACKGROUND,
        borderRadius: 16,
        borderBottomWidth: 15,
        borderTopWidth: 15,
        borderColor: '#4fbee6',

        // Drop shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
        overflow: 'visible', // required so notches render outside bounds
    },

    /* ── Top section ── */
    topSection: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 14,
        gap: 8,
    },

    /* ── Divider ── */
    dividerRow: {
        height: NOTCH_SIZE,
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
    },
    notch: {
        width: NOTCH_SIZE,
        height: NOTCH_SIZE,
        borderRadius: NOTCH_SIZE / 2,
        backgroundColor: '#dadadacc', // match your screen/parent background
        borderWidth: 1,
        borderColor: BORDER_COLOR,
        position: 'absolute',
        zIndex: 100,
    },
    notchLeft: {
        left: -(NOTCH_SIZE / 2),
    },
    notchRight: {
        right: -(NOTCH_SIZE / 2),
    },
    dashedLineContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: NOTCH_SIZE / 2,
        overflow: 'hidden',
    },

    /* ── Bottom section ── */
    bottomSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 5,
        paddingVertical: 10,
    },
    actionButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
        fontFamily: 'app-regular',
    },
    actionText: {
        color: '#1E60D4',
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 0.2,
        fontFamily: 'app-regular',
    },
    verticalSep: {
        width: 1.5,
        height: 24,
        backgroundColor: '#dadada',
    },

    /* ── Shared row / text styles ── */
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    badge: {
        backgroundColor: '#E9DAEF',
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    badgeText: {
        color: '#7B4FA0',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.8,
        textTransform: 'uppercase',
        fontFamily: 'app-regular',
    },
    utsLabel: {
        color: '#000',
        fontSize: 12,
        fontFamily: 'app-regular',
    },
    utsValue: {
        color: '#000',
        fontSize: 15,
        fontFamily: 'app-semi-bold',
    },
    fieldLabel: {
        color: '#7f7e84',
        fontSize: 13,
        fontWeight: '500',
        // letterSpacing: 1,
        // textTransform: 'uppercase',
        // marginBottom: 1,
        // fontFamily: 'app-semi-bold',
    },
    fieldValue: {
        color: '#1a1a1a',
        fontSize: 14,
        fontWeight: '700',
        fontFamily: 'app-regular',
    },
    stationText: {
        color: '#000',
        fontSize: 14,
        fontWeight: '600',
        flex: 1,
        textTransform: 'uppercase',
        // fontFamily: 'app-semi-bold',
    },
    distanceText: {
        color: '#000',
        fontSize: 11,
        fontWeight: '600',
        marginHorizontal: 4,
        // fontFamily: 'app-regular',
    },
});


