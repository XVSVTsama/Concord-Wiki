# Domain and IP Rules

### DOMAIN

Matches a complete domain.

### DOMAIN-SUFFIX

Matches a domain suffix.

Example: `google.com` matches `www.google.com`, `mail.google.com`, and `google.com`, but not `content-google.com`.

### DOMAIN-KEYWORD

Domain keyword matching.

### DOMAIN-WILDCARD

Wildcard matching; only the `*` and `?` wildcards are supported: `*` matches zero or more characters, `?` matches one character.

Here `*` can match across `.`, unlike the wildcards in rule provider `domain` entries.

### DOMAIN-REGEX

Domain regular expression matching. The regex may contain commas; the target is taken from after the last comma.

### GEOSITE

Matches domains in the specified category of the GeoSite data, as in `GEOSITE,youtube,PROXY`.

Prefix the category with `!` to negate it, as in `GEOSITE,!cn,PROXY`. Append `@attribute` after the category to take only entries carrying that attribute, as in `GEOSITE,google@ads,PROXY`; multiple attributes can be appended in sequence.

### IP-CIDR & IP-CIDR6

Matches a target IP address range. `IP-CIDR6` is just an alias of `IP-CIDR`; both accept IPv4 and IPv6 ranges.

### IP-SUFFIX

Matches a target IP suffix range.

### IP-ASN

Matches the ASN of the target IP, based on `ASN.mmdb`; it does not match while that file is not yet loaded.

### GEOIP

Matches the country code of the target IP, based on the mmdb data. Prefix the code with `!` to negate it, as in `GEOIP,!CN,PROXY`; `LAN` matches LAN addresses.

### SRC-GEOIP

Matches the country code of the source IP; `!` negation and `LAN` are likewise supported.

### SRC-IP-ASN

Matches the ASN of the source IP, based on `ASN.mmdb`; it does not match while that file is not yet loaded.

### SRC-IP-CIDR

Matches a source IP address range.

### SRC-IP-SUFFIX

Matches a source IP suffix range.
