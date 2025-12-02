/**
 * Request Logger Middleware
 * Logs all incoming requests with timing information
 */

const requestLogger = (req, res, next) => {
    const startTime = Date.now();

    // Log request details
    console.log(`\n📨 ${req.method} ${req.path}`, {
        timestamp: new Date().toISOString(),
        ip: req.ip || req.connection.remoteAddress,
        userAgent: req.get('user-agent'),
        query: Object.keys(req.query).length > 0 ? req.query : undefined,
        body: req.method !== 'GET' && req.body ?
            (req.body.password ? { ...req.body, password: '[REDACTED]' } : req.body) :
            undefined
    });

    // Log response
    res.on('finish', () => {
        const duration = Date.now() - startTime;
        const statusEmoji = res.statusCode < 400 ? '✅' : '❌';

        console.log(`${statusEmoji} ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
    });

    next();
};

module.exports = requestLogger;
