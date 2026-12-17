// import './WeatherForm.css';
// import { useRef, useState, useEffect, useMemo } from "react";
// const WeatherForm = () => {
//     const inpCity = useRef('');
//     const inpCoutry = useRef('');
//     const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
//     const [weather, setWeather] = useState(null);
//     const [forecast, setForecast] = useState([]); // Прогноз на 5 днів
//     const [error, setError] = useState(null);
//     const [thema, setThema] = useState("day");
//     const [showSettings, setShowSettings]=useState(false);
//     const [settings, setSettings] = useState({
//         textColor: "#636363",
//         backgroundColor: "#d9d9d9",
//         favorite: "",
//     });

//     const updateTheme = () => {
//         const currentHour = new Date().getHours();
//         setThema(currentHour >= 6 && currentHour < 18 ? "day" : "night");
//     };

//     useEffect(() => {
//         updateTheme();
//         const savedSettings = JSON.parse(localStorage.getItem("weatherAppSettings"));
//         if (savedSettings) {
//             setSettings(savedSettings);
//         }
//     }, []);

//     useEffect(() => {
//         if (!weather) {
//             document.body.style.backgroundColor = settings.backgroundColor;
//             document.body.style.color = settings.textColor;
//         }
//     }, [settings, weather]);
//         // Групуємо 3-годинні прогнози в приблизний список по днях (до 5 днів)
//     const buildDailyForecast = (list) => {
//         const byDay = new Map();

//         for (const item of list) {
//             const dateKey = item.dt_txt.split(" ")[0]; // "YYYY-MM-DD"
//             if (!byDay.has(dateKey)) {
//                 byDay.set(dateKey, item);
//             } else if (item.dt_txt.includes("12:00:00")) {
//                 // Віддаємо перевагу денному заміру о 12:00
//                 byDay.set(dateKey, item);
//             }
//         }

//         return Array.from(byDay.values()).slice(0, 5);
//     };
//     const clickHandle = () => {
//         const city = inpCity.current.value.trim();
//         const country = inpCoutry.current.value.trim();
//         if (!city) {
//             setError("Введіть назву міста.");
//             return;
//         }

//         if (!country) {
//             setError("Введіть назву країни");
//             return;
//         }
//         fetch(`https://api.openweathermap.org/data/2.5/weather?q=${inpCity.current.value},&appid=${apiKey}&units=metric&lang=ua`)
//             .then((resp) => {
//                 if (!resp.ok) {
//                     throw new Error("Такого міста нема")

//                 }
//                 // console.log(resp.json());

//                 return resp.json();
//             })

//             .then((data) => {
//                 setWeather(data);
//                 setError(null);
//                 console.log(data);
//             })

//             .catch((err) => {
//                 setError(err.message);
//                 setWeather(null);
//             });

//     };
//     const handleSettingsChange = (e) => {
//         const { name, value } = e.target;
//         setSettings((prevSettings) => ({
//             ...prevSettings,
//             [name]: value,
//         }));
//     };

//     const saveSettings = () => {
//         localStorage.setItem("weatherAppSettings", JSON.stringify(settings));
//         alert("Налаштування збережено!");
//     };

//     const isDay = weather
//     ?weather.sys?.sunrise * 1000 <= Date.now() && Date.now() <= weather?.sys?.sunset * 1000
//     :thema === "day";
//         // 1. Визначаємо тип погоди з відповіді OpenWeatherMap
//     const getWeatherEffect = () => {
//         if (!weather) return "default";
//         const main = weather.weather[0].main.toLowerCase();
//         if (main.includes("rain") || main.includes("drizzle") || main.includes("thunderstorm")) {
//             return "rain";
//         }
//         if (main.includes("snow")) {
//             return "snow";
//         }
//         if (main.includes("clear")) {
//             return isDay ? "clear-day" : "clear-night";
//         }
//         if (main.includes("cloud") || main.includes("mist") || main.includes("fog")) {
//             return "clouds";
//         }
//         return "default";
//     };

//     const weatherEffect = getWeatherEffect();

//     // 2. Генеруємо координати крапель/сніжинок один раз, щоб не смикались при кліках
//     const particles = useMemo(() => {
//         return Array.from({ length: 60 }).map((_, i) => ({
//             id: i,
//             left: `${Math.random() * 100}%`,
//             duration: `${0.6 + Math.random() * 0.8}s`,
//             delay: `${Math.random() * 2}s`,
//         }));
//     }, []);

//     return (
//         // Додаємо клас погоди на головний контейнер
//         <div className={`app-wrapper bg-${weatherEffect}`}>
            
//             {/* Ефект сонця */}
//             {weatherEffect === "clear-day" && <div className="sun-effect"></div>}

//             {/* Ефект місяця та зірок */}
//             {weatherEffect === "clear-night" && <div className="moon-effect"></div>}

//             {/* Ефект хмар */}
//             {weatherEffect === "clouds" && <div className="clouds-effect"></div>}

//             {/* Ефект дощу або снігу */}
//             {(weatherEffect === "rain" || weatherEffect === "snow") && (
//                 <div className="particles-layer">
//                     {particles.map((p) => (
//                         <div
//                             key={p.id}
//                             className={weatherEffect === "rain" ? "raindrop" : "snowflake"}
//                             style={{
//                                 left: p.left,
//                                 animationDuration: weatherEffect === "snow" ? `${parseFloat(p.duration) * 3}s` : p.duration,
//                                 animationDelay: p.delay,
//                             }}
//                         />
//                     ))}
//                 </div>
//             )}

//             {/* Основний контент із z-index вище за ефекти */}
//             <div className="content-layer">
//                 <h1>Погода у вашому місті:</h1>
//                 <div className='weather'>
//                     <div className="col-3">
//                         <h3>Введіть назву вашого міста:</h3>
//                         <input type="text" ref={inpCity} className="form-control my-3" placeholder="Наприклад: Одеса" />
//                         <h3>Введіть назву вашої країни:</h3>
//                         <input type="text" ref={inpCoutry} className="form-control my-3" placeholder="Наприклад: UA або Україна" />
//                     </div>
//                     <button type="button" className="btn btn-success" onClick={clickHandle}>Отримати</button>

//                     {error && <p className="text-danger mt-3">{error}</p>}

//                     {weather && (
//                         <div className="weather-card mt-3">
//                             <h3>Місто: {weather.name}</h3>
//                             <p>Температура: {Math.round(weather.main.temp)}°C</p>
//                             <p>Вологість: {weather.main.humidity}%</p>
//                             <p>Опис: {weather.weather[0].description}</p>
//                             <p>Час сходу сонця: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
//                             <p>Час заходу сонця: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
//                             {/* Беремо рідну іконку поточної погоди замість статичної 01d */}
//                             <img
//                                 src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
//                                 alt={weather.weather[0].description}
//                                 width="100"
//                             />
//                         </div>
//                     )}
//                 </div>

//                 <div className="form-check form-switch">
//                     <input
//                         className="form-check-input"
//                         type="checkbox"
//                         role="switch"
//                         id="flexSwitchCheckDefault"
//                         checked={showSettings}
//                         onChange={() => setShowSettings(!showSettings)}
//                     />
//                     <label className="form-check-label" htmlFor="flexSwitchCheckDefault">Показати налаштування</label>
//                 </div>

//                 {showSettings && (
//                     <div className="seting">
//                         <h3 className="mt-5">Налаштування</h3>
//                         <label>Колір тексту:</label>
//                         <div>
//                             <input type="color" name="textColor" value={settings.textColor}
//                                 onChange={handleSettingsChange} className="form-control mb-3" />
//                             <label>Колір Фону:</label>
//                             <input type="color" name="backgroundColor" value={settings.backgroundColor}
//                                 onChange={handleSettingsChange} className="form-control mb-3" />
//                             <label>Улюблене місто:</label>
//                             <input type="text" name="favorite" value={settings.favorite}
//                                 onChange={handleSettingsChange} className="form-control mb-3" />
//                         </div>
//                         <button className="btn btn-primary" onClick={saveSettings}>Зберегти</button>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
//     //застарілий код

//     // return (
//     //     <div className={`${thema === "day" ? { textColor: "#2b2b2b", backgroundColor: "#fafafa" } : { textColor: "#fafafa", backgroundColor: "#2b2b2b" }}`}>

//     //         <h1 > Погода у вашому місті:</h1>
//     //         <div className='weather'>
//     //             <div className="col-3">
//     //                 <h3>Введіть назву вашого міста:</h3>
//     //                 <input type="text" ref={inpCity} className="form-control my-3" placeholder="Наприклад: Одеса"></input>
//     //                 <h3>Введіть назву вашої країни:</h3>
//     //                 <input type="text" ref={inpCoutry} className="form-control my-3" placeholder="Наприклад: Україна"></input>
//     //             </div>
//     //             <button type="button" className="btn btn-outline-success" onClick={clickHandle}>Отримати</button>


//     //             {error && <p className="text-danger mt-3">{error}</p>}

//     //             {weather && (
//     //                 <div className="mt-3">
//     //                     <h3>Місто: {weather.name}</h3>
//     //                     <p>Температура: {weather.main.temp}°C</p>
//     //                     <p>Вологість: {weather.main.humidity}%</p>
//     //                     <p>Опис: {weather.weather[0].description}</p>

//     //                     <p>Час сходу сонця: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
//     //                     <p>Час заходу сонця:{new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
//     //                     <img
//     //                         src={isDay ? "https://openweathermap.org/img/wn/01d@2x.png" : " https://openweathermap.org/img/wn/01n@2x.png"}
//     //                         alt={isDay ? "Сонце" : "Місяць"}
//     //                         width="100" />

//     //                 </div>

//     //             )}
//     //         </div>
//     //         <div class="form-check form-switch">
//     //         <input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault"
//     //         checked={showSettings}
//     //         onChange={() => setShowSettings(!showSettings)}
//     //         />
//     //         <label class="form-check-label" for="flexSwitchCheckDefault">Показати налаштування</label>
//     //         </div>
//     //         {showSettings && (
//     //         <div className="seting">
//     //             <h3 className="mt-5">Налаштування</h3>

//     //             <label>Колір тексту:</label>

//     //             <div >
//     //                 <input type="color" name="textColor" value={settings.textColor}
//     //                     onChange={handleSettingsChange} className="form-control mb-3" />
//     //                 <label>Колір Фону:</label>
//     //                 <input type="color" name="backgroundColor" value={settings.backgroundColor}
//     //                     onChange={handleSettingsChange} className="form-control mb-3" />
//     //                 <label>Улюблене місто:</label>
//     //                 <input type="text" name="favorite" value={settings.favorite}
//     //                     onChange={handleSettingsChange} className="form-control mb-3" />
//     //             </div>
//     //             <button className="btn btn-outline-primary" onClick={saveSettings}>Зберегти</button>
//     //         </div>

//     //         )}
//     //     </div>
//     // );
// };
// export default WeatherForm;

import './WeatherForm.css';
import WeatherParticles from "./WeatherParticles";
import { useRef, useState, useEffect, useMemo } from "react";

const WeatherForm = () => {
    const inpCity = useRef('');
    const inpCoutry = useRef('');
    const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]); // Прогноз на 5 днів
    const [error, setError] = useState(null);
    const [thema, setThema] = useState("day");
    const [showSettings, setShowSettings] = useState(false);
    const [settings, setSettings] = useState({
        textColor: "#636363",
        backgroundColor: "#d9d9d9",
        favorite: "",
    });

    const updateTheme = () => {
        const currentHour = new Date().getHours();
        setThema(currentHour >= 6 && currentHour < 18 ? "day" : "night");
    };

    useEffect(() => {
        updateTheme();
        const savedSettings = JSON.parse(localStorage.getItem("weatherAppSettings"));
        if (savedSettings) {
            setSettings(savedSettings);
        }
    }, []);

    useEffect(() => {
        if (!weather) {
            document.body.style.backgroundColor = settings.backgroundColor;
            document.body.style.color = settings.textColor;
        }
    }, [settings, weather]);

    // Групуємо 3-годинні прогнози в приблизний список по днях (до 5 днів)
    const buildDailyForecast = (list) => {
        const byDay = new Map();

        for (const item of list) {
            const dateKey = item.dt_txt.split(" ")[0]; // "YYYY-MM-DD"
            if (!byDay.has(dateKey)) {
                byDay.set(dateKey, item);
            } else if (item.dt_txt.includes("12:00:00")) {
                // Віддаємо перевагу денному заміру о 12:00
                byDay.set(dateKey, item);
            }
        }

        return Array.from(byDay.values()).slice(0, 5);
    };

    const clickHandle = () => {
        const city = inpCity.current.value.trim();
        const country = inpCoutry.current.value.trim();
        if (!city) {
            setError("Введіть назву міста.");
            return;
        }
        if (!country) {
            setError("Введіть назву країни");
            return;
        }

        const query = `${encodeURIComponent(city)},${encodeURIComponent(country)}`;
        const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${apiKey}&units=metric&lang=ua`;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=${apiKey}&units=metric&lang=ua`;

        Promise.all([fetch(currentUrl), fetch(forecastUrl)])
            .then(async ([currentResp, forecastResp]) => {
                if (!currentResp.ok || !forecastResp.ok) {
                    throw new Error("Такого міста нема");
                }
                const currentData = await currentResp.json();
                const forecastData = await forecastResp.json();
                return { currentData, forecastData };
            })
            .then(({ currentData, forecastData }) => {
                setWeather(currentData);
                setForecast(buildDailyForecast(forecastData.list || []));
                setError(null);
            })
            .catch((err) => {
                setError(err.message);
                setWeather(null);
                setForecast([]);
            });
    };

    const handleSettingsChange = (e) => {
        const { name, value } = e.target;
        setSettings((prevSettings) => ({
            ...prevSettings,
            [name]: value,
        }));
    };

    const saveSettings = () => {
        localStorage.setItem("weatherAppSettings", JSON.stringify(settings));
        alert("Налаштування збережено!");
    };

    const isDay = weather
        ? weather.sys.sunrise * 1000 <= Date.now() && Date.now() <= weather.sys.sunset * 1000
        : thema === "day";

  const getWeatherEffect = () => {
    if (!weather) return "default";
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes("rain") || main.includes("drizzle") || main.includes("thunderstorm")) {
        return "rain";
    }
    if (main.includes("snow")) {
        return "snow";
    }
    if (main.includes("mist") || main.includes("fog") || main.includes("haze")) {
        return "fog";
    }
    if (main.includes("clear")) {
        return isDay ? "clear-day" : "clear-night";
    }
    if (main.includes("cloud")) {
        return "clouds";
    }
    return "default";
};

    const weatherEffect = getWeatherEffect();

    // const particles = useMemo(() => {
    //     return Array.from({ length: 60 }).map((_, i) => ({
    //         id: i,
    //         left: `${Math.random() * 100}%`,
    //         duration: `${0.6 + Math.random() * 0.8}s`,
    //         delay: `${Math.random() * 2}s`,
    //     }));
    // }, []);

    const formatDayLabel = (dtTxt) => {
        const date = new Date(dtTxt.replace(" ", "T"));
        return date.toLocaleDateString("uk-UA", {
            weekday: "short",
            day: "2-digit",
            month: "2-digit",
        });
    };

    return (
        <div className={`app-wrapper bg-${weatherEffect}`}>
            {weatherEffect === "clear-day" && <div className="sun-effect"></div>}
            {weatherEffect === "clear-night" && <div className="moon-effect"></div>}
            {weatherEffect === "clouds" && <div className="clouds-effect"></div>}
            {/* {(weatherEffect === "rain" || weatherEffect === "snow") && (
                <div className="particles-layer">
                    {particles.map((p) => (
                        <div
                            key={p.id}
                            className={weatherEffect === "rain" ? "raindrop" : "snowflake"}
                            style={{
                                left: p.left,
                                animationDuration: weatherEffect === "snow" ? `${parseFloat(p.duration) * 3}s` : p.duration,
                                animationDelay: p.delay,
                            }}
                        />
                    ))}
                </div>
            )} */ <WeatherParticles weatherEffect={weatherEffect} />}

            <div className="content-layer">
                <h1>Погода у вашому місті:</h1>
                <div className="main-weather-row">
                    <div className='weather'>
                        <div className="col-3">
                            <h3>Введіть назву вашого міста:</h3>
                            <input type="text" ref={inpCity} className="form-control my-3" placeholder="Наприклад: Одеса" />
                            <h3>Введіть назву вашої країни:</h3>
                            <input type="text" ref={inpCoutry} className="form-control my-3" placeholder="Наприклад: UA або Україна" />
                        </div>
                        <button type="button" className="btn btn-success" onClick={clickHandle}>Отримати</button>

                        {error && <p className="text-danger mt-3">{error}</p>}

                        {weather && (
                            <div className="weather-card mt-3">
                                <h3>Місто: {weather.name}</h3>
                                <p>Температура: {Math.round(weather.main.temp)}°C</p>
                                <p>Вологість: {weather.main.humidity}%</p>
                                <p>Опис: {weather.weather[0].description}</p>
                                <p>Час сходу сонця: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}</p>
                                <p>Час заходу сонця: {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}</p>
                                <img
                                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                                    alt={weather.weather[0].description}
                                    width="100"
                                />
                            </div>
                        )}
                    </div>

                    {/* Невелика табличка прогнозу на 5 днів по центру */}
                    {forecast.length > 0 && (
                        <div className="forecast-center-wrapper">
                            <div className="forecast-box">
                                <h4 className="forecast-title">Прогноз на 5 днів</h4>
                                <table className="forecast-table">
                                    <thead>
                                        <tr>
                                            <th>День</th>
                                            <th>Погода</th>
                                            <th>Темп.</th>
                                            <th>Опис</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {forecast.map((dayItem) => (
                                            <tr key={dayItem.dt}>
                                                <td>{formatDayLabel(dayItem.dt_txt)}</td>
                                                <td>
                                                    <img
                                                        src={`https://openweathermap.org/img/wn/${dayItem.weather[0].icon}.png`}
                                                        alt={dayItem.weather[0].description}
                                                        width="36"
                                                        height="36"
                                                    />
                                                </td>
                                                <td>{Math.round(dayItem.main.temp)}°C</td>
                                                <td className="forecast-desc">{dayItem.weather[0].description}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                    
                    <div className="settings-dock">
                    <div className="form-check form-switch">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            id="flexSwitchCheckDefault"
                            checked={showSettings}
                            onChange={() => setShowSettings(!showSettings)}
                        />
                        <label className="form-check-label" htmlFor="flexSwitchCheckDefault">Показати налаштування</label>
                    </div>

                    {showSettings && (
                        <div className="seting">
                            <h3 className="mt-5">Налаштування</h3>
                            <label>Колір тексту:</label>
                            <div>
                                <input type="color" name="textColor" value={settings.textColor}
                                    onChange={handleSettingsChange} className="form-control mb-3" />
                                <label>Колір Фону:</label>
                                <input type="color" name="backgroundColor" value={settings.backgroundColor}
                                    onChange={handleSettingsChange} className="form-control mb-3" />
                                <label>Улюблене місто:</label>
                                <input type="text" name="favorite" value={settings.favorite}
                                    onChange={handleSettingsChange} className="form-control mb-3" />
                            </div>
                            <button className="btn btn-primary" onClick={saveSettings}>Зберегти</button>
                        </div>
                
                )}
            </div>
            </div>
        </div>
        </div>
    );
};

export default WeatherForm;
