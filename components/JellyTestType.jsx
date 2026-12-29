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
                    .type("in FTC.")
                    .pause(2000)
                    .delete()
                    .type("before matches.")
                    .pause(2000)
                    .delete()
                    .type("for your robot.")
                    .pause(2000)
                    .delete()
                    .type("with a simple API.")
                    .pause(2000)
                    .delete()
            }
        />
    )
}
