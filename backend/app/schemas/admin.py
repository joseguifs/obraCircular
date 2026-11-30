from datetime import datetime
from decimal import Decimal
from typing import Literal, Self
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, model_validator

from app.models.enums import (
    AnuncioStatus,
    ContestacaoMotivo,
    ContestacaoStatus,
    ReembolsoStatus,
    UsuarioStatus,
)
from app.schemas.anuncio import Preco


class ContagemPorStatus(BaseModel):
    total: int
    por_status: dict[str, int]


class AdminResumoResponse(BaseModel):
    usuarios: ContagemPorStatus
    anuncios: ContagemPorStatus
    categorias: ContagemPorStatus
    administradores: int


class AdminUsuarioFilters(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    status: UsuarioStatus | None = None
    search: str | None = Field(default=None, min_length=1, max_length=100)
    incluir_excluidos: bool = False
    offset: int = Field(default=0, ge=0)
    limit: int = Field(default=20, ge=1, le=100)


class AdminUsuarioResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    nome: str
    email: str
    telefone: str | None
    status: UsuarioStatus
    administrador: bool = False
    criado_em: datetime
    atualizado_em: datetime
    deletado_em: datetime | None


class AdminUsuarioListResponse(BaseModel):
    items: list[AdminUsuarioResponse]
    total: int
    offset: int
    limit: int


class AdminUsuarioStatusUpdate(BaseModel):
    status: UsuarioStatus


class AdminAnuncioFilters(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    status: AnuncioStatus | None = None
    search: str | None = Field(default=None, min_length=1, max_length=100)
    category_id: UUID | None = None
    vendedor_id: UUID | None = None
    incluir_excluidos: bool = False
    offset: int = Field(default=0, ge=0)
    limit: int = Field(default=20, ge=1, le=100)


class AdminAnuncioResponse(BaseModel):
    id: UUID
    titulo: str
    descricao: str
    preco: Decimal
    quantidade: int
    status: AnuncioStatus
    categoria_id: UUID
    categoria_nome: str
    vendedor_id: UUID
    vendedor_nome: str
    vendedor_email: str
    imagem_capa_url: str | None
    postado_em: datetime
    atualizado_em: datetime
    encerrado_em: datetime | None
    deletado_em: datetime | None


class AdminAnuncioListResponse(BaseModel):
    items: list[AdminAnuncioResponse]
    total: int
    offset: int
    limit: int


class AdminAnuncioUpdate(BaseModel):
    """Ajuste de dados do anúncio pela moderação.

    Endereço e imagens continuam sendo do vendedor, e o status é derivado da
    quantidade (encerrar tem rota própria).
    """

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    titulo: str | None = Field(default=None, min_length=3, max_length=150)
    descricao: str | None = Field(default=None, min_length=10)
    categoria_id: UUID | None = None
    preco: Preco | None = None
    quantidade: int | None = Field(default=None, ge=0)

    @model_validator(mode="after")
    def validar_campos_informados(self) -> Self:
        if not self.model_fields_set:
            raise ValueError("Informe ao menos um campo para atualizar.")
        if any(getattr(self, campo) is None for campo in self.model_fields_set):
            raise ValueError("Campos obrigatórios não podem receber null.")
        return self


class AdminContestacaoFilters(BaseModel):
    status: ContestacaoStatus | None = None
    offset: int = Field(default=0, ge=0)
    limit: int = Field(default=20, ge=1, le=100)


class AdminContestacaoResponse(BaseModel):
    id: UUID
    pedido_id: UUID
    anuncio_titulo: str
    comprador_nome: str
    vendedor_nome: str
    motivo: ContestacaoMotivo
    descricao: str
    status: ContestacaoStatus
    criado_em: datetime
    resolucao: str | None
    resolvida_por: UUID | None
    resolvida_em: datetime | None
    reembolso_status: ReembolsoStatus | None
    reembolso_externo_id: str | None


class AdminContestacaoListResponse(BaseModel):
    items: list[AdminContestacaoResponse]
    total: int
    offset: int
    limit: int


class AdminContestacaoDecisao(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    status: Literal["ACEITA", "RECUSADA"]
    resolucao: str = Field(min_length=3, max_length=2000)
