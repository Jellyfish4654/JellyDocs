"use client"

import TypeIt from 'typeit-react';

export default function JellyTestType({strings}) {
    return (
        <TypeIt
            options = {{
                speed: 100,
                deleteSpeed: 70,
                lifeLike: true,
                startDelay: 200,
                breakLines: false,
                waitUntilVisible: true,
                loop: true,
            }}
            getBeforeInit = {
                (instance) => instance
                    .type("in parallel.")
                    .pause(2000)
                    .delete()
                    .type("for FTC.")
                    .pause(2000)
                    .delete()
                    .type("in no time.")
                    .pause(2000)
                    .delete()
                    .type("without hurdles.")
                    .pause(2000)
                    .delete()
                    .type("the right way.")
                    .pause(2000)
                    .delete()
            }
        />
    )
}
