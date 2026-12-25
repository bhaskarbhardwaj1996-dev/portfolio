import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

type AuthenticatedRequest = Request & { user?: { id: string; role: string; companyId: string } | null };

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
    const header = req.headers.authorization;
    if (!header || typeof header !== 'string' || !header.startsWith('Bearer ')) {
      req.user = null;
      next();
      return;
    }

    const token = header.slice(7);
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret') as { sub?: string; role?: string; companyId?: string };
      req.user = {
        id: decoded.sub ?? 'unknown',
        role: decoded.role ?? 'property_manager',
        companyId: decoded.companyId ?? process.env.DEFAULT_COMPANY_ID ?? 'company-horizon',
      };
    } catch {
      req.user = null;
    }

    next();
  }
}
