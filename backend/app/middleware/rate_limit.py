from fastapi import Request, HTTPException, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from collections import defaultdict
from datetime import datetime, timedelta
from typing import Dict, Tuple
import asyncio


class RateLimitMiddleware(BaseHTTPMiddleware):
    """
    Rate limiting middleware to prevent brute force attacks and API abuse.
    Tracks requests by IP address and endpoint.
    """
    def __init__(self, app, requests_per_minute: int = 60, burst_size: int = 10):
        super().__init__(app)
        self.requests_per_minute = requests_per_minute
        self.burst_size = burst_size
        # Store: {ip: {endpoint: [(timestamp, count)]}}
        self.request_counts: Dict[str, Dict[str, list]] = defaultdict(lambda: defaultdict(list))
        self.cleanup_interval = 60  # Cleanup old entries every 60 seconds
        self.last_cleanup = datetime.now()
        
    async def dispatch(self, request: Request, call_next):
        client_ip = request.client.host
        endpoint = f"{request.method}:{request.url.path}"
        
        # Cleanup old entries periodically
        await self._cleanup_old_entries()
        
        # Check rate limit
        if await self._is_rate_limited(client_ip, endpoint):
            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                content={
                    "detail": "Too many requests. Please try again later.",
                    "retry_after": 60
                }
            )
        
        # Record this request
        await self._record_request(client_ip, endpoint)
        
        response = await call_next(request)
        return response
    
    async def _is_rate_limited(self, ip: str, endpoint: str) -> bool:
        """Check if the IP has exceeded rate limits for this endpoint"""
        now = datetime.now()
        one_minute_ago = now - timedelta(minutes=1)
        
        # Get requests for this IP and endpoint in the last minute
        requests = self.request_counts[ip][endpoint]
        recent_requests = [ts for ts in requests if ts > one_minute_ago]
        
        # Special stricter limits for auth endpoints
        if "/auth/login" in endpoint or "/auth/register" in endpoint:
            max_requests = 5  # Only 5 login attempts per minute
        else:
            max_requests = self.requests_per_minute
        
        return len(recent_requests) >= max_requests
    
    async def _record_request(self, ip: str, endpoint: str):
        """Record a request timestamp"""
        now = datetime.now()
        self.request_counts[ip][endpoint].append(now)
    
    async def _cleanup_old_entries(self):
        """Remove old entries to prevent memory bloat"""
        now = datetime.now()
        if (now - self.last_cleanup).seconds < self.cleanup_interval:
            return
        
        one_hour_ago = now - timedelta(hours=1)
        
        # Clean up old entries
        for ip in list(self.request_counts.keys()):
            for endpoint in list(self.request_counts[ip].keys()):
                self.request_counts[ip][endpoint] = [
                    ts for ts in self.request_counts[ip][endpoint] 
                    if ts > one_hour_ago
                ]
                if not self.request_counts[ip][endpoint]:
                    del self.request_counts[ip][endpoint]
            
            if not self.request_counts[ip]:
                del self.request_counts[ip]
        
        self.last_cleanup = now
