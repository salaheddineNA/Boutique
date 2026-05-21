import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    // Vérifier si l'utilisateur est administrateur
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      );
    }
    
    let updateData: any = {};
    let newStatus: string;

    switch (action) {
      case 'mark-read':
        updateData = { status: 'READ' };
        newStatus = 'read';
        break;
      case 'mark-archived':
        updateData = { status: 'ARCHIVED' };
        newStatus = 'archived';
        break;
      default:
        return NextResponse.json(
          { error: 'Action non valide' },
          { status: 400 }
        );
    }

    await prisma.message.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Message mis à jour',
      data: {
        id: params.id,
        status: newStatus,
        updatedAt: new Date().toISOString(),
      }
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du message:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Vérifier si l'utilisateur est administrateur
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 401 }
      );
    }
    
    const token = authHeader.substring(7);
    
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      
      // Vérifier si l'utilisateur est admin
      if (decoded.role !== 'ADMIN') {
        return NextResponse.json(
          { error: 'Accès refusé' },
          { status: 403 }
        );
      }
    } catch (jwtError) {
      return NextResponse.json(
        { error: 'Token invalide' },
        { status: 401 }
      );
    }

    await prisma.message.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ 
      success: true, 
      message: 'Message supprimé' 
    });
  } catch (error) {
    console.error('Erreur lors de la suppression du message:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
