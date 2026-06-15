import React from 'react';
import { PropTypes } from 'prop-types';

const Emoji = ({ symbol, label, ...rest }) => (
  <span
    role="img"
    aria-label={label || undefined}
    aria-hidden={label ? undefined : true}
    {...rest}
  >
    {symbol}
  </span>
);

Emoji.propTypes = {
  symbol: PropTypes.string.isRequired,
  label: PropTypes.string,
};

Emoji.defaultProps = {
  label: undefined,
};

export default Emoji;
