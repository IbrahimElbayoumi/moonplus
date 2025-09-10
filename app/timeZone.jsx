"use client";

import {timeZoned} from "./helpers/timeZoned";

export function TimeZone(props) {
    return (
        <div>
            {timeZoned(props.date)}
        </div>
    )
}