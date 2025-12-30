import type { Channel } from '../types/billing'
function mapChannel2Icon(channel: Channel) {
    return 'ssdsafa'
}

function formattedDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed, so add 1
    const day = String(date.getDate()).padStart(2, '0');
    const formattedDateString = `${year}-${month}-${day}`;
    return formattedDateString
}

export { formattedDate }