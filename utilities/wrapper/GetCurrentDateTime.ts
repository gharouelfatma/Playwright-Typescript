// Obtenir la date et l'heure actuelles au format souhaité dans le fuseau horaire local
export const GetCurrentDateTime = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const localNow = new Date(now.getTime() - offset * 60 * 1000);

    const day = String(localNow.getUTCDate()).padStart(2, '0');
    // const month = String(localNow.getUTCMonth() + 1).padStart(2, '0');
    // const year = localNow.getUTCFullYear();
    const hours = String(localNow.getUTCHours()).padStart(2, '0');
    const minutes = String(localNow.getUTCMinutes()).padStart(2, '0');
    const seconds = String(localNow.getUTCSeconds()).padStart(2, '0');

    return `${day}:${hours}:${minutes}`;
};
