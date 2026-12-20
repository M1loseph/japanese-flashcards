import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

// eslint-disable-next-line import-x/no-named-as-default-member -- Plugins register on the Day.js default instance.
dayjs.extend(duration);

export default dayjs;
