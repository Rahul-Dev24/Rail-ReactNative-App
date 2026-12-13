

export const getBookingDate = (date: Date): string => {
    const result = new Date(date);
    result.setDate(result.getDate() - 7);
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",];

    const weekday = result.toLocaleDateString("en-GB", { weekday: "short", });
    const day = result.getDate(); const month = months[result.getMonth()];
    const year = String(result.getFullYear()).slice(-2);
    return `${weekday}, ${day} ${month} ${year}`;
};

export const getBookingTimerDate = (date: Date): string => {
    const result = new Date(date);
    result.setDate(result.getDate() - 7);

    const months = [
        "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
        "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
    ];

    const day = String(result.getDate()).padStart(2, "0");
    const month = months[result.getMonth()];
    const year = result.getFullYear();

    // const hours = String(result.getHours()).padStart(2, "0");
    // const minutes = String(result.getMinutes()).padStart(2, "0");

    const hours = "07";
    const minutes = "34";

    return `${day} ${month} ${year}, ${hours}:${minutes}`;
};


//*************************************************************** */



function isValidDate(date: Date): boolean {
    return date instanceof Date && !Number.isNaN(date.getTime());
}

function formatBookingDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function addOneMonth(date: Date): Date {
    const result = new Date(date);
    const originalDay = result.getDate();

    result.setDate(1);
    result.setMonth(result.getMonth() + 1);

    const lastDay = new Date(
        result.getFullYear(),
        result.getMonth() + 1,
        0
    ).getDate();

    result.setDate(Math.min(originalDay, lastDay));

    return result;
}

// Current date - 7 days
export function getBookingFromDate(
    date: Date,
    includeTime: boolean
): string {
    if (!isValidDate(date)) {
        throw new Error("Invalid date provided");
    }

    const fromDate = addDays(date, -7);
    const datePart = formatBookingDate(fromDate);

    return includeTime ? `${datePart} 07:34` : datePart;
}

// From date + 1 calendar month
export function getAfter30DaysDate(date: Date): string {
    if (!isValidDate(date)) {
        throw new Error("Invalid from date provided");
    }

    return formatBookingDate(addOneMonth(addDays(date, -7)));
}

