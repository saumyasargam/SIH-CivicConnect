"use client"
import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";

export const Potholes = () => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch("/animation/Road.json")
            .then((res) => res.json())
            .then((data) => setAnimationData(data));
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto">
            {animationData && (
                <div className="relative">
                    <Lottie 
                        animationData={animationData} 
                        loop={true} 
                        autoplay={true}
                        className="w-full h-auto"
                    />
                </div>
            )}
        </div>
    )
}

export const Coins = () => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch("/animation/Coin.json")
            .then((res) => res.json())
            .then((data) => setAnimationData(data));
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto">
            {animationData && (
                <div className="relative">
                    <Lottie 
                        animationData={animationData} 
                        loop={true} 
                        autoplay={true}
                        className="w-full h-auto"
                    />
                </div>
            )}
        </div>
    )
}
export const Location = () => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch("/animation/Location.json")
            .then((res) => res.json())
            .then((data) => setAnimationData(data));
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto">
            {animationData && (
                <div className="relative">
                    <Lottie 
                        animationData={animationData} 
                        loop={true} 
                        autoplay={true}
                        className="w-full h-auto"
                    />
                </div>
            )}
        </div>
    )
}
export const Upload = () => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch("/animation/Uploading.json")
            .then((res) => res.json())
            .then((data) => setAnimationData(data));
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto">
            {animationData && (
                <div className="relative">
                    <Lottie 
                        animationData={animationData} 
                        loop={true} 
                        autoplay={true}
                        className="w-full h-auto"
                    />
                </div>
            )}
        </div>
    )
}


export const Bins = () => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch("/animation/Trash.json")
            .then((res) => res.json())
            .then((data) => setAnimationData(data));
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto">
            {animationData && (
                <div className="relative">
                    <Lottie 
                        animationData={animationData} 
                        loop={true} 
                        autoplay={true}
                        className="w-full h-auto"
                    />
                </div>
            )}
        </div>
    )
}

export const Community = () => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        fetch("/animation/Community.json")
            .then((res) => res.json())
            .then((data) => setAnimationData(data));
    }, []);

    return (
        <div className="w-full max-w-lg mx-auto">
            {animationData && (
                <div className="relative">
                    <Lottie 
                        animationData={animationData} 
                        loop={true} 
                        autoplay={true}
                        className="w-full h-auto"
                    />
                </div>
            )}
        </div>
    )
}