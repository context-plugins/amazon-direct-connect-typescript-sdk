import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAllocateConnectionOnInterconnectSchema,
  type XAmzTargetAllocateConnectionOnInterconnect,
} from "../models/xamz-target-allocate-connection-on-interconnect.js";
import {
  xAmzTargetAllocateHostedConnectionSchema,
  type XAmzTargetAllocateHostedConnection,
} from "../models/xamz-target-allocate-hosted-connection.js";
import {
  xAmzTargetAllocatePrivateVirtualInterfaceSchema,
  type XAmzTargetAllocatePrivateVirtualInterface,
} from "../models/xamz-target-allocate-private-virtual-interface.js";
import {
  xAmzTargetAllocatePublicVirtualInterfaceSchema,
  type XAmzTargetAllocatePublicVirtualInterface,
} from "../models/xamz-target-allocate-public-virtual-interface.js";
import {
  xAmzTargetAllocateTransitVirtualInterfaceSchema,
  type XAmzTargetAllocateTransitVirtualInterface,
} from "../models/xamz-target-allocate-transit-virtual-interface.js";
import {
  xAmzTargetAssociateConnectionWithLagSchema,
  type XAmzTargetAssociateConnectionWithLag,
} from "../models/xamz-target-associate-connection-with-lag.js";
import {
  xAmzTargetAssociateHostedConnectionSchema,
  type XAmzTargetAssociateHostedConnection,
} from "../models/xamz-target-associate-hosted-connection.js";
import {
  xAmzTargetAssociateMacSecKeySchema,
  type XAmzTargetAssociateMacSecKey,
} from "../models/xamz-target-associate-mac-sec-key.js";
import {
  xAmzTargetAssociateVirtualInterfaceSchema,
  type XAmzTargetAssociateVirtualInterface,
} from "../models/xamz-target-associate-virtual-interface.js";
import {
  xAmzTargetConfirmConnectionSchema,
  type XAmzTargetConfirmConnection,
} from "../models/xamz-target-confirm-connection.js";
import {
  xAmzTargetConfirmCustomerAgreementSchema,
  type XAmzTargetConfirmCustomerAgreement,
} from "../models/xamz-target-confirm-customer-agreement.js";
import {
  xAmzTargetConfirmPrivateVirtualInterfaceSchema,
  type XAmzTargetConfirmPrivateVirtualInterface,
} from "../models/xamz-target-confirm-private-virtual-interface.js";
import {
  xAmzTargetConfirmPublicVirtualInterfaceSchema,
  type XAmzTargetConfirmPublicVirtualInterface,
} from "../models/xamz-target-confirm-public-virtual-interface.js";
import {
  xAmzTargetConfirmTransitVirtualInterfaceSchema,
  type XAmzTargetConfirmTransitVirtualInterface,
} from "../models/xamz-target-confirm-transit-virtual-interface.js";
import {
  xAmzTargetCreateBgpPeerSchema,
  type XAmzTargetCreateBgpPeer,
} from "../models/xamz-target-create-bgp-peer.js";
import {
  xAmzTargetCreateConnectionSchema,
  type XAmzTargetCreateConnection,
} from "../models/xamz-target-create-connection.js";
import {
  xAmzTargetCreateDirectConnectGatewayAssociationProposalSchema,
  type XAmzTargetCreateDirectConnectGatewayAssociationProposal,
} from "../models/xamz-target-create-direct-connect-gateway-association-proposal.js";
import {
  xAmzTargetCreateDirectConnectGatewayAssociationSchema,
  type XAmzTargetCreateDirectConnectGatewayAssociation,
} from "../models/xamz-target-create-direct-connect-gateway-association.js";
import {
  xAmzTargetCreateDirectConnectGatewaySchema,
  type XAmzTargetCreateDirectConnectGateway,
} from "../models/xamz-target-create-direct-connect-gateway.js";
import {
  xAmzTargetCreateInterconnectSchema,
  type XAmzTargetCreateInterconnect,
} from "../models/xamz-target-create-interconnect.js";
import { xAmzTargetCreateLagSchema, type XAmzTargetCreateLag } from "../models/xamz-target-create-lag.js";
import {
  xAmzTargetCreatePrivateVirtualInterfaceSchema,
  type XAmzTargetCreatePrivateVirtualInterface,
} from "../models/xamz-target-create-private-virtual-interface.js";
import {
  xAmzTargetCreatePublicVirtualInterfaceSchema,
  type XAmzTargetCreatePublicVirtualInterface,
} from "../models/xamz-target-create-public-virtual-interface.js";
import {
  xAmzTargetCreateTransitVirtualInterfaceSchema,
  type XAmzTargetCreateTransitVirtualInterface,
} from "../models/xamz-target-create-transit-virtual-interface.js";
import {
  xAmzTargetDeleteBgpPeerSchema,
  type XAmzTargetDeleteBgpPeer,
} from "../models/xamz-target-delete-bgp-peer.js";
import {
  xAmzTargetDeleteConnectionSchema,
  type XAmzTargetDeleteConnection,
} from "../models/xamz-target-delete-connection.js";
import {
  xAmzTargetDeleteDirectConnectGatewayAssociationProposalSchema,
  type XAmzTargetDeleteDirectConnectGatewayAssociationProposal,
} from "../models/xamz-target-delete-direct-connect-gateway-association-proposal.js";
import {
  xAmzTargetDeleteDirectConnectGatewayAssociationSchema,
  type XAmzTargetDeleteDirectConnectGatewayAssociation,
} from "../models/xamz-target-delete-direct-connect-gateway-association.js";
import {
  xAmzTargetDeleteDirectConnectGatewaySchema,
  type XAmzTargetDeleteDirectConnectGateway,
} from "../models/xamz-target-delete-direct-connect-gateway.js";
import {
  xAmzTargetDeleteInterconnectSchema,
  type XAmzTargetDeleteInterconnect,
} from "../models/xamz-target-delete-interconnect.js";
import { xAmzTargetDeleteLagSchema, type XAmzTargetDeleteLag } from "../models/xamz-target-delete-lag.js";
import {
  xAmzTargetDeleteVirtualInterfaceSchema,
  type XAmzTargetDeleteVirtualInterface,
} from "../models/xamz-target-delete-virtual-interface.js";
import {
  xAmzTargetDescribeConnectionLoaSchema,
  type XAmzTargetDescribeConnectionLoa,
} from "../models/xamz-target-describe-connection-loa.js";
import {
  xAmzTargetDescribeConnectionsOnInterconnectSchema,
  type XAmzTargetDescribeConnectionsOnInterconnect,
} from "../models/xamz-target-describe-connections-on-interconnect.js";
import {
  xAmzTargetDescribeConnectionsSchema,
  type XAmzTargetDescribeConnections,
} from "../models/xamz-target-describe-connections.js";
import {
  xAmzTargetDescribeCustomerMetadataSchema,
  type XAmzTargetDescribeCustomerMetadata,
} from "../models/xamz-target-describe-customer-metadata.js";
import {
  xAmzTargetDescribeDirectConnectGatewayAssociationProposalsSchema,
  type XAmzTargetDescribeDirectConnectGatewayAssociationProposals,
} from "../models/xamz-target-describe-direct-connect-gateway-association-proposals.js";
import {
  xAmzTargetDescribeDirectConnectGatewayAssociationsSchema,
  type XAmzTargetDescribeDirectConnectGatewayAssociations,
} from "../models/xamz-target-describe-direct-connect-gateway-associations.js";
import {
  xAmzTargetDescribeDirectConnectGatewayAttachmentsSchema,
  type XAmzTargetDescribeDirectConnectGatewayAttachments,
} from "../models/xamz-target-describe-direct-connect-gateway-attachments.js";
import {
  xAmzTargetDescribeDirectConnectGatewaysSchema,
  type XAmzTargetDescribeDirectConnectGateways,
} from "../models/xamz-target-describe-direct-connect-gateways.js";
import {
  xAmzTargetDescribeHostedConnectionsSchema,
  type XAmzTargetDescribeHostedConnections,
} from "../models/xamz-target-describe-hosted-connections.js";
import {
  xAmzTargetDescribeInterconnectLoaSchema,
  type XAmzTargetDescribeInterconnectLoa,
} from "../models/xamz-target-describe-interconnect-loa.js";
import {
  xAmzTargetDescribeInterconnectsSchema,
  type XAmzTargetDescribeInterconnects,
} from "../models/xamz-target-describe-interconnects.js";
import {
  xAmzTargetDescribeLagsSchema,
  type XAmzTargetDescribeLags,
} from "../models/xamz-target-describe-lags.js";
import {
  xAmzTargetDescribeLoaSchema,
  type XAmzTargetDescribeLoa,
} from "../models/xamz-target-describe-loa.js";
import {
  xAmzTargetDescribeLocationsSchema,
  type XAmzTargetDescribeLocations,
} from "../models/xamz-target-describe-locations.js";
import {
  xAmzTargetDescribeRouterConfigurationSchema,
  type XAmzTargetDescribeRouterConfiguration,
} from "../models/xamz-target-describe-router-configuration.js";
import {
  xAmzTargetDescribeTagsSchema,
  type XAmzTargetDescribeTags,
} from "../models/xamz-target-describe-tags.js";
import {
  xAmzTargetDescribeVirtualGatewaysSchema,
  type XAmzTargetDescribeVirtualGateways,
} from "../models/xamz-target-describe-virtual-gateways.js";
import {
  xAmzTargetDescribeVirtualInterfacesSchema,
  type XAmzTargetDescribeVirtualInterfaces,
} from "../models/xamz-target-describe-virtual-interfaces.js";
import {
  xAmzTargetDisassociateConnectionFromLagSchema,
  type XAmzTargetDisassociateConnectionFromLag,
} from "../models/xamz-target-disassociate-connection-from-lag.js";
import {
  xAmzTargetDisassociateMacSecKeySchema,
  type XAmzTargetDisassociateMacSecKey,
} from "../models/xamz-target-disassociate-mac-sec-key.js";
import {
  xAmzTargetListVirtualInterfaceTestHistorySchema,
  type XAmzTargetListVirtualInterfaceTestHistory,
} from "../models/xamz-target-list-virtual-interface-test-history.js";
import {
  xAmzTargetStartBgpFailoverTestSchema,
  type XAmzTargetStartBgpFailoverTest,
} from "../models/xamz-target-start-bgp-failover-test.js";
import {
  xAmzTargetStopBgpFailoverTestSchema,
  type XAmzTargetStopBgpFailoverTest,
} from "../models/xamz-target-stop-bgp-failover-test.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateConnectionSchema,
  type XAmzTargetUpdateConnection,
} from "../models/xamz-target-update-connection.js";
import {
  xAmzTargetUpdateDirectConnectGatewayAssociationSchema,
  type XAmzTargetUpdateDirectConnectGatewayAssociation,
} from "../models/xamz-target-update-direct-connect-gateway-association.js";
import {
  xAmzTargetUpdateDirectConnectGatewaySchema,
  type XAmzTargetUpdateDirectConnectGateway,
} from "../models/xamz-target-update-direct-connect-gateway.js";
import { xAmzTargetUpdateLagSchema, type XAmzTargetUpdateLag } from "../models/xamz-target-update-lag.js";
import {
  xAmzTargetUpdateVirtualInterfaceAttributesSchema,
  type XAmzTargetUpdateVirtualInterfaceAttributes,
} from "../models/xamz-target-update-virtual-interface-attributes.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AwsDirectConnect {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Direct Connect Gateway Association Proposal
   *
   * @remarks
   * Accepts a proposal request to attach a virtual private gateway or transit gateway to a Direct
   * Connect gateway.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptDirectConnectGatewayAssociationProposal(
    request: AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcceptDirectConnectGatewayAssociationProposal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AcceptDirectConnectGatewayAssociationProposalError,
      },
      options,
    );
  }

  /**
   * Allocate Connection On Interconnect
   *
   * @remarks
   * Deprecated. Use AllocateHostedConnection instead. Creates a hosted connection on an
   * interconnect. Allocates a VLAN number and a specified amount of bandwidth for use by a hosted
   * connection on the specified interconnect. Intended for use by Direct Connect Partners only.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AllocateConnectionOnInterconnectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  allocateConnectionOnInterconnect(
    request: AwsDirectConnect.AllocateConnectionOnInterconnectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AllocateConnectionOnInterconnectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AllocateConnectionOnInterconnect"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAllocateConnectionOnInterconnectSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AllocateConnectionOnInterconnectError,
      },
      options,
    );
  }

  /**
   * Allocate Hosted Connection
   *
   * @remarks
   * Creates a hosted connection on the specified interconnect or a link aggregation group (LAG) of
   * interconnects. Allocates a VLAN number and a specified amount of capacity (bandwidth) for use
   * by a hosted connection on the specified interconnect or LAG of interconnects. Amazon Web
   * Services polices the hosted connection for the specified capacity and the Direct Connect
   * Partner must also police the hosted connection for the specified capacity. Intended for use by
   * Direct Connect Partners only.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AllocateHostedConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  allocateHostedConnection(
    request: AwsDirectConnect.AllocateHostedConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AllocateHostedConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AllocateHostedConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAllocateHostedConnectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AllocateHostedConnectionError,
      },
      options,
    );
  }

  /**
   * Allocate Private Virtual Interface
   *
   * @remarks
   * Provisions a private virtual interface to be owned by the specified Amazon Web Services
   * account. Virtual interfaces created using this action must be confirmed by the owner using
   * ConfirmPrivateVirtualInterface. Until then, the virtual interface is in the Confirming state
   * and is not available to handle traffic.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AllocatePrivateVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  allocatePrivateVirtualInterface(
    request: AwsDirectConnect.AllocatePrivateVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AllocatePrivateVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AllocatePrivateVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAllocatePrivateVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AllocatePrivateVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Allocate Public Virtual Interface
   *
   * @remarks
   * Provisions a public virtual interface to be owned by the specified Amazon Web Services account.
   * The owner of a connection calls this function to provision a public virtual interface to be
   * owned by the specified Amazon Web Services account. Virtual interfaces created using this
   * function must be confirmed by the owner using ConfirmPublicVirtualInterface. Until this step
   * has been completed, the virtual interface is in the confirming state and is not available to
   * handle traffic. When creating an IPv6 public virtual interface, omit the Amazon address and
   * customer address. IPv6 addresses are automatically assigned from the Amazon pool of IPv6
   * addresses; you cannot specify custom IPv6 addresses.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AllocatePublicVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  allocatePublicVirtualInterface(
    request: AwsDirectConnect.AllocatePublicVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AllocatePublicVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AllocatePublicVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAllocatePublicVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AllocatePublicVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Allocate Transit Virtual Interface
   *
   * @remarks
   * Provisions a transit virtual interface to be owned by the specified Amazon Web Services
   * account. Use this type of interface to connect a transit gateway to your Direct Connect
   * gateway. The owner of a connection provisions a transit virtual interface to be owned by the
   * specified Amazon Web Services account. After you create a transit virtual interface, it must be
   * confirmed by the owner using ConfirmTransitVirtualInterface. Until this step has been
   * completed, the transit virtual interface is in the requested state and is not available to
   * handle traffic.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AllocateTransitVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  allocateTransitVirtualInterface(
    request: AwsDirectConnect.AllocateTransitVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AllocateTransitVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AllocateTransitVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAllocateTransitVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AllocateTransitVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Associate Connection With Lag
   *
   * @remarks
   * Associates an existing connection with a link aggregation group (LAG). The connection is
   * interrupted and re-established as a member of the LAG (connectivity to Amazon Web Services is
   * interrupted). The connection must be hosted on the same Direct Connect endpoint as the LAG, and
   * its bandwidth must match the bandwidth for the LAG. You can re-associate a connection that's
   * currently associated with a different LAG; however, if removing the connection would cause the
   * original LAG to fall below its setting for minimum number of operational connections, the
   * request fails. Any virtual interfaces that are directly associated with the connection are
   * automatically re-associated with the LAG. If the connection was originally associated with a
   * different LAG, the virtual interfaces remain associated with the original LAG. For
   * interconnects, any hosted connections are automatically re-associated with the LAG. If the
   * interconnect was originally associated with a different LAG, the hosted connections remain
   * associated with the original LAG.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AssociateConnectionWithLagError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateConnectionWithLag(
    request: AwsDirectConnect.AssociateConnectionWithLagRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AssociateConnectionWithLagError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateConnectionWithLag"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAssociateConnectionWithLagSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AssociateConnectionWithLagError,
      },
      options,
    );
  }

  /**
   * Associate Hosted Connection
   *
   * @remarks
   * Associates a hosted connection and its virtual interfaces with a link aggregation group (LAG)
   * or interconnect. If the target interconnect or LAG has an existing hosted connection with a
   * conflicting VLAN number or IP address, the operation fails. This action temporarily interrupts
   * the hosted connection's connectivity to Amazon Web Services as it is being migrated. Intended
   * for use by Direct Connect Partners only.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AssociateHostedConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateHostedConnection(
    request: AwsDirectConnect.AssociateHostedConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AssociateHostedConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateHostedConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAssociateHostedConnectionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AssociateHostedConnectionError,
      },
      options,
    );
  }

  /**
   * Associate Mac Sec Key
   *
   * @remarks
   * Associates a MAC Security (MACsec) Connection Key Name (CKN)/ Connectivity Association Key
   * (CAK) pair with a Direct Connect connection. You must supply either the secretARN, or the
   * CKN/CAK (ckn and cak) pair in the request. For information about MAC Security (MACsec) key
   * considerations, see MACsec pre-shared CKN/CAK key considerations in the Direct Connect User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AssociateMacSecKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateMacSecKey(
    request: AwsDirectConnect.AssociateMacSecKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AssociateMacSecKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateMacSecKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAssociateMacSecKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AssociateMacSecKeyError,
      },
      options,
    );
  }

  /**
   * Associate Virtual Interface
   *
   * @remarks
   * Associates a virtual interface with a specified link aggregation group (LAG) or connection.
   * Connectivity to Amazon Web Services is temporarily interrupted as the virtual interface is
   * being migrated. If the target connection or LAG has an associated virtual interface with a
   * conflicting VLAN number or a conflicting IP address, the operation fails. Virtual interfaces
   * associated with a hosted connection cannot be associated with a LAG; hosted connections must be
   * migrated along with their virtual interfaces using AssociateHostedConnection. To reassociate a
   * virtual interface to a new connection or LAG, the requester must own either the virtual
   * interface itself or the connection to which the virtual interface is currently associated.
   * Additionally, the requester must own the connection or LAG for the association.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.AssociateVirtualInterfaceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateVirtualInterface(
    request: AwsDirectConnect.AssociateVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.AssociateVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AssociateVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAssociateVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.AssociateVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Confirm Connection
   *
   * @remarks
   * Confirms the creation of the specified hosted connection on an interconnect. Upon creation, the
   * hosted connection is initially in the Ordering state, and remains in this state until the owner
   * confirms creation of the hosted connection.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.ConfirmConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  confirmConnection(
    request: AwsDirectConnect.ConfirmConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.ConfirmConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ConfirmConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetConfirmConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.ConfirmConnectionError,
      },
      options,
    );
  }

  /**
   * Confirm Customer Agreement
   *
   * @remarks
   * The confirmation of the terms of agreement when creating the connection/link aggregation group
   * (LAG).
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.ConfirmCustomerAgreementError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  confirmCustomerAgreement(
    request: AwsDirectConnect.ConfirmCustomerAgreementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.ConfirmCustomerAgreementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ConfirmCustomerAgreement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetConfirmCustomerAgreementSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.ConfirmCustomerAgreementError,
      },
      options,
    );
  }

  /**
   * Confirm Private Virtual Interface
   *
   * @remarks
   * Accepts ownership of a private virtual interface created by another Amazon Web Services
   * account. After the virtual interface owner makes this call, the virtual interface is created
   * and attached to the specified virtual private gateway or Direct Connect gateway, and is made
   * available to handle traffic.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.ConfirmPrivateVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  confirmPrivateVirtualInterface(
    request: AwsDirectConnect.ConfirmPrivateVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.ConfirmPrivateVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ConfirmPrivateVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetConfirmPrivateVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.ConfirmPrivateVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Confirm Public Virtual Interface
   *
   * @remarks
   * Accepts ownership of a public virtual interface created by another Amazon Web Services account.
   * After the virtual interface owner makes this call, the specified virtual interface is created
   * and made available to handle traffic.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.ConfirmPublicVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  confirmPublicVirtualInterface(
    request: AwsDirectConnect.ConfirmPublicVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.ConfirmPublicVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ConfirmPublicVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetConfirmPublicVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.ConfirmPublicVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Confirm Transit Virtual Interface
   *
   * @remarks
   * Accepts ownership of a transit virtual interface created by another Amazon Web Services
   * account. After the owner of the transit virtual interface makes this call, the specified
   * transit virtual interface is created and made available to handle traffic.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.ConfirmTransitVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  confirmTransitVirtualInterface(
    request: AwsDirectConnect.ConfirmTransitVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.ConfirmTransitVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ConfirmTransitVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetConfirmTransitVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.ConfirmTransitVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Create BGPPeer
   *
   * @remarks
   * Creates a BGP peer on the specified virtual interface. You must create a BGP peer for the
   * corresponding address family (IPv4/IPv6) in order to access Amazon Web Services resources that
   * also use that address family. If logical redundancy is not supported by the connection,
   * interconnect, or LAG, the BGP peer cannot be in the same address family as an existing BGP peer
   * on the virtual interface. When creating a IPv6 BGP peer, omit the Amazon address and customer
   * address. IPv6 addresses are automatically assigned from the Amazon pool of IPv6 addresses; you
   * cannot specify custom IPv6 addresses. If you let Amazon Web Services auto-assign IPv4
   * addresses, a /30 CIDR will be allocated from 169.254.0.0/16. Amazon Web Services does not
   * recommend this option if you intend to use the customer router peer IP address as the source
   * and destination for traffic. Instead you should use RFC 1918 or other addressing, and specify
   * the address yourself. For more information about RFC 1918 see Address Allocation for Private
   * Internets. For a public virtual interface, the Autonomous System Number (ASN) must be private
   * or already on the allow list for the virtual interface.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateBgpPeerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createBgpPeer(
    request: AwsDirectConnect.CreateBgpPeerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateBgpPeerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateBGPPeer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateBgpPeerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateBgpPeerError,
      },
      options,
    );
  }

  /**
   * Create Connection
   *
   * @remarks
   * Creates a connection between a customer network and a specific Direct Connect location. A
   * connection links your internal network to an Direct Connect location over a standard Ethernet
   * fiber-optic cable. One end of the cable is connected to your router, the other to an Direct
   * Connect router. To find the locations for your Region, use DescribeLocations. You can
   * automatically add the new connection to a link aggregation group (LAG) by specifying a LAG ID
   * in the request. This ensures that the new connection is allocated on the same Direct Connect
   * endpoint that hosts the specified LAG. If there are no available ports on the endpoint, the
   * request fails and no connection is created.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConnection(
    request: AwsDirectConnect.CreateConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateConnectionError,
      },
      options,
    );
  }

  /**
   * Create Direct Connect Gateway
   *
   * @remarks
   * Creates a Direct Connect gateway, which is an intermediate object that enables you to connect a
   * set of virtual interfaces and virtual private gateways. A Direct Connect gateway is global and
   * visible in any Amazon Web Services Region after it is created. The virtual interfaces and
   * virtual private gateways that are connected through a Direct Connect gateway can be in
   * different Amazon Web Services Regions. This enables you to connect to a VPC in any Region,
   * regardless of the Region in which the virtual interfaces are located, and pass traffic between
   * them.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateDirectConnectGatewayError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDirectConnectGateway(
    request: AwsDirectConnect.CreateDirectConnectGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateDirectConnectGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDirectConnectGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateDirectConnectGatewaySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateDirectConnectGatewayError,
      },
      options,
    );
  }

  /**
   * Create Direct Connect Gateway Association
   *
   * @remarks
   * Creates an association between a Direct Connect gateway and a virtual private gateway. The
   * virtual private gateway must be attached to a VPC and must not be associated with another
   * Direct Connect gateway.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateDirectConnectGatewayAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDirectConnectGatewayAssociation(
    request: AwsDirectConnect.CreateDirectConnectGatewayAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateDirectConnectGatewayAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDirectConnectGatewayAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateDirectConnectGatewayAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateDirectConnectGatewayAssociationError,
      },
      options,
    );
  }

  /**
   * Create Direct Connect Gateway Association Proposal
   *
   * @remarks
   * Creates a proposal to associate the specified virtual private gateway or transit gateway with
   * the specified Direct Connect gateway. You can associate a Direct Connect gateway and virtual
   * private gateway or transit gateway that is owned by any Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDirectConnectGatewayAssociationProposal(
    request: AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDirectConnectGatewayAssociationProposal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateDirectConnectGatewayAssociationProposalSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateDirectConnectGatewayAssociationProposalError,
      },
      options,
    );
  }

  /**
   * Create Interconnect
   *
   * @remarks
   * Creates an interconnect between an Direct Connect Partner's network and a specific Direct
   * Connect location. An interconnect is a connection that is capable of hosting other connections.
   * The Direct Connect Partner can use an interconnect to provide Direct Connect hosted connections
   * to customers through their own network services. Like a standard connection, an interconnect
   * links the partner's network to an Direct Connect location over a standard Ethernet fiber-optic
   * cable. One end is connected to the partner's router, the other to an Direct Connect router. You
   * can automatically add the new interconnect to a link aggregation group (LAG) by specifying a
   * LAG ID in the request. This ensures that the new interconnect is allocated on the same Direct
   * Connect endpoint that hosts the specified LAG. If there are no available ports on the endpoint,
   * the request fails and no interconnect is created. For each end customer, the Direct Connect
   * Partner provisions a connection on their interconnect by calling AllocateHostedConnection. The
   * end customer can then connect to Amazon Web Services resources by creating a virtual interface
   * on their connection, using the VLAN assigned to them by the Direct Co
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateInterconnectError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createInterconnect(
    request: AwsDirectConnect.CreateInterconnectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateInterconnectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInterconnect"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateInterconnectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateInterconnectError,
      },
      options,
    );
  }

  /**
   * Create Lag
   *
   * @remarks
   * Creates a link aggregation group (LAG) with the specified number of bundled physical dedicated
   * connections between the customer network and a specific Direct Connect location. A LAG is a
   * logical interface that uses the Link Aggregation Control Protocol (LACP) to aggregate multiple
   * interfaces, enabling you to treat them as a single interface. All connections in a LAG must use
   * the same bandwidth (either 1Gbps, 10Gbps, 100Gbps, or 400Gbps) and must terminate at the same
   * Direct Connect endpoint. You can have up to 10 dedicated connections per location. Regardless
   * of this limit, if you request more connections for the LAG than Direct Connect can allocate on
   * a single endpoint, no LAG is created.. You can specify an existing physical dedicated
   * connection or interconnect to include in the LAG (which counts towards the total number of
   * connections). Doing so interrupts the current physical dedicated connection, and re-establishes
   * them as a member of the LAG. The LAG will be created on the same Direct Connect endpoint to
   * which the dedicated connection terminates. Any virtual interfaces associated with the dedicated
   * connection are automatically disassociated and re-associated with the LAG. The
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateLagError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLag(
    request: AwsDirectConnect.CreateLagRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateLagError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLag"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateLagSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateLagError,
      },
      options,
    );
  }

  /**
   * Create Private Virtual Interface
   *
   * @remarks
   * Creates a private virtual interface. A virtual interface is the VLAN that transports Direct
   * Connect traffic. A private virtual interface can be connected to either a Direct Connect
   * gateway or a Virtual Private Gateway (VGW). Connecting the private virtual interface to a
   * Direct Connect gateway enables the possibility for connecting to multiple VPCs, including VPCs
   * in different Amazon Web Services Regions. Connecting the private virtual interface to a VGW
   * only provides access to a single VPC within the same Region. Setting the MTU of a virtual
   * interface to 8500 (jumbo frames) can cause an update to the underlying physical connection if
   * it wasn't updated to support jumbo frames. Updating the connection disrupts network
   * connectivity for all virtual interfaces associated with the connection for up to 30 seconds. To
   * check whether your connection supports jumbo frames, call DescribeConnections. To check whether
   * your virtual interface supports jumbo frames, call DescribeVirtualInterfaces.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreatePrivateVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPrivateVirtualInterface(
    request: AwsDirectConnect.CreatePrivateVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreatePrivateVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePrivateVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreatePrivateVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreatePrivateVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Create Public Virtual Interface
   *
   * @remarks
   * Creates a public virtual interface. A virtual interface is the VLAN that transports Direct
   * Connect traffic. A public virtual interface supports sending traffic to public services of
   * Amazon Web Services such as Amazon S3. When creating an IPv6 public virtual interface
   * (addressFamily is ipv6), leave the customer and amazon address fields blank to use
   * auto-assigned IPv6 space. Custom IPv6 addresses are not supported.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreatePublicVirtualInterfaceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPublicVirtualInterface(
    request: AwsDirectConnect.CreatePublicVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreatePublicVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePublicVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreatePublicVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreatePublicVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Create Transit Virtual Interface
   *
   * @remarks
   * Creates a transit virtual interface. A transit virtual interface should be used to access one
   * or more transit gateways associated with Direct Connect gateways. A transit virtual interface
   * enables the connection of multiple VPCs attached to a transit gateway to a Direct Connect
   * gateway. If you associate your transit gateway with one or more Direct Connect gateways, the
   * Autonomous System Number (ASN) used by the transit gateway and the Direct Connect gateway must
   * be different. For example, if you use the default ASN 64512 for both your the transit gateway
   * and Direct Connect gateway, the association request fails. A jumbo MTU value must be either
   * 1500 or 8500. No other values will be accepted. Setting the MTU of a virtual interface to 8500
   * (jumbo frames) can cause an update to the underlying physical connection if it wasn't updated
   * to support jumbo frames. Updating the connection disrupts network connectivity for all virtual
   * interfaces associated with the connection for up to 30 seconds. To check whether your
   * connection supports jumbo frames, call DescribeConnections. To check whether your virtual
   * interface supports jumbo frames, call DescribeVirtualInterfaces.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.CreateTransitVirtualInterfaceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTransitVirtualInterface(
    request: AwsDirectConnect.CreateTransitVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.CreateTransitVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTransitVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateTransitVirtualInterfaceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.CreateTransitVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Delete BGPPeer
   *
   * @remarks
   * Deletes the specified BGP peer on the specified virtual interface with the specified customer
   * address and ASN. You cannot delete the last BGP peer from a virtual interface.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteBgpPeerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteBgpPeer(
    request: AwsDirectConnect.DeleteBgpPeerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteBgpPeerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteBGPPeer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBgpPeerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteBgpPeerError,
      },
      options,
    );
  }

  /**
   * Delete Connection
   *
   * @remarks
   * Deletes the specified connection. Deleting a connection only stops the Direct Connect port hour
   * and data transfer charges. If you are partnering with any third parties to connect with the
   * Direct Connect location, you must cancel your service with them separately.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConnection(
    request: AwsDirectConnect.DeleteConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Direct Connect Gateway
   *
   * @remarks
   * Deletes the specified Direct Connect gateway. You must first delete all virtual interfaces that
   * are attached to the Direct Connect gateway and disassociate all virtual private gateways
   * associated with the Direct Connect gateway.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteDirectConnectGatewayError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDirectConnectGateway(
    request: AwsDirectConnect.DeleteDirectConnectGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteDirectConnectGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDirectConnectGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteDirectConnectGatewaySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteDirectConnectGatewayError,
      },
      options,
    );
  }

  /**
   * Delete Direct Connect Gateway Association
   *
   * @remarks
   * Deletes the association between the specified Direct Connect gateway and virtual private
   * gateway. We recommend that you specify the associationID to delete the association.
   * Alternatively, if you own virtual gateway and a Direct Connect gateway association, you can
   * specify the virtualGatewayId and directConnectGatewayId to delete an association.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteDirectConnectGatewayAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDirectConnectGatewayAssociation(
    request: AwsDirectConnect.DeleteDirectConnectGatewayAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteDirectConnectGatewayAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDirectConnectGatewayAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteDirectConnectGatewayAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteDirectConnectGatewayAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Direct Connect Gateway Association Proposal
   *
   * @remarks
   * Deletes the association proposal request between the specified Direct Connect gateway and
   * virtual private gateway or transit gateway.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDirectConnectGatewayAssociationProposal(
    request: AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDirectConnectGatewayAssociationProposal"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteDirectConnectGatewayAssociationProposalSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteDirectConnectGatewayAssociationProposalError,
      },
      options,
    );
  }

  /**
   * Delete Interconnect
   *
   * @remarks
   * Deletes the specified interconnect. Intended for use by Direct Connect Partners only.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteInterconnectError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteInterconnect(
    request: AwsDirectConnect.DeleteInterconnectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteInterconnectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInterconnect"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteInterconnectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteInterconnectError,
      },
      options,
    );
  }

  /**
   * Delete Lag
   *
   * @remarks
   * Deletes the specified link aggregation group (LAG). You cannot delete a LAG if it has active
   * virtual interfaces or hosted connections.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteLagError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLag(
    request: AwsDirectConnect.DeleteLagRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteLagError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLag"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLagSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteLagError,
      },
      options,
    );
  }

  /**
   * Delete Virtual Interface
   *
   * @remarks
   * Deletes a virtual interface.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DeleteVirtualInterfaceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteVirtualInterface(
    request: AwsDirectConnect.DeleteVirtualInterfaceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DeleteVirtualInterfaceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteVirtualInterface"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteVirtualInterfaceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DeleteVirtualInterfaceError,
      },
      options,
    );
  }

  /**
   * Describe Connection Loa
   *
   * @remarks
   * Deprecated. Use DescribeLoa instead. Gets the LOA-CFA for a connection. The Letter of
   * Authorization - Connecting Facility Assignment (LOA-CFA) is a document that your APN partner or
   * service provider uses when establishing your cross connect to Amazon Web Services at the
   * colocation facility. For more information, see Requesting Cross Connects at Direct Connect
   * Locations in the Direct Connect User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeConnectionLoaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  describeConnectionLoa(
    request: AwsDirectConnect.DescribeConnectionLoaRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeConnectionLoaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConnectionLoa"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeConnectionLoaSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeConnectionLoaError,
      },
      options,
    );
  }

  /**
   * Describe Connections
   *
   * @remarks
   * Displays the specified connection or all connections in this Region.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeConnectionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeConnections(
    request: AwsDirectConnect.DescribeConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeConnectionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeConnectionsError,
      },
      options,
    );
  }

  /**
   * Describe Connections On Interconnect
   *
   * @remarks
   * Deprecated. Use DescribeHostedConnections instead. Lists the connections that have been
   * provisioned on the specified interconnect. Intended for use by Direct Connect Partners only.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeConnectionsOnInterconnectError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  describeConnectionsOnInterconnect(
    request: AwsDirectConnect.DescribeConnectionsOnInterconnectRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeConnectionsOnInterconnectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConnectionsOnInterconnect"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConnectionsOnInterconnectSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeConnectionsOnInterconnectError,
      },
      options,
    );
  }

  /**
   * Describe Customer Metadata
   *
   * @remarks
   * Get and view a list of customer agreements, along with their signed status and whether the
   * customer is an NNIPartner, NNIPartnerV2, or a nonPartner.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeCustomerMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCustomerMetadata(
    request: AwsDirectConnect.DescribeCustomerMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeCustomerMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCustomerMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeCustomerMetadataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeCustomerMetadataError,
      },
      options,
    );
  }

  /**
   * Describe Direct Connect Gateway Association Proposals
   *
   * @remarks
   * Describes one or more association proposals for connection between a virtual private gateway or
   * transit gateway and a Direct Connect gateway.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDirectConnectGatewayAssociationProposals(
    request: AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDirectConnectGatewayAssociationProposals"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDirectConnectGatewayAssociationProposalsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeDirectConnectGatewayAssociationProposalsError,
      },
      options,
    );
  }

  /**
   * Describe Direct Connect Gateway Associations
   *
   * @remarks
   * Lists the associations between your Direct Connect gateways and virtual private gateways and
   * transit gateways. You must specify one of the following: A Direct Connect gateway The response
   * contains all virtual private gateways and transit gateways associated with the Direct Connect
   * gateway. A virtual private gateway The response contains the Direct Connect gateway. A transit
   * gateway The response contains the Direct Connect gateway. A Direct Connect gateway and a
   * virtual private gateway The response contains the association between the Direct Connect
   * gateway and virtual private gateway. A Direct Connect gateway and a transit gateway The
   * response contains the association between the Direct Connect gateway and transit gateway. A
   * Direct Connect gateway and a virtual private gateway The response contains the association
   * between the Direct Connect gateway and virtual private gateway. A Direct Connect gateway
   * association to a Cloud WAN core network The response contains the Cloud WAN core network ID
   * that the Direct Connect gateway is associated to.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeDirectConnectGatewayAssociationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDirectConnectGatewayAssociations(
    request: AwsDirectConnect.DescribeDirectConnectGatewayAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewayAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDirectConnectGatewayAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDirectConnectGatewayAssociationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeDirectConnectGatewayAssociationsError,
      },
      options,
    );
  }

  /**
   * Describe Direct Connect Gateway Attachments
   *
   * @remarks
   * Lists the attachments between your Direct Connect gateways and virtual interfaces. You must
   * specify a Direct Connect gateway, a virtual interface, or both. If you specify a Direct Connect
   * gateway, the response contains all virtual interfaces attached to the Direct Connect gateway.
   * If you specify a virtual interface, the response contains all Direct Connect gateways attached
   * to the virtual interface. If you specify both, the response contains the attachment between the
   * Direct Connect gateway and the virtual interface.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDirectConnectGatewayAttachments(
    request: AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDirectConnectGatewayAttachments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDirectConnectGatewayAttachmentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeDirectConnectGatewayAttachmentsError,
      },
      options,
    );
  }

  /**
   * Describe Direct Connect Gateways
   *
   * @remarks
   * Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted
   * Direct Connect gateways are not returned.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeDirectConnectGatewaysError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDirectConnectGateways(
    request: AwsDirectConnect.DescribeDirectConnectGatewaysRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeDirectConnectGatewaysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDirectConnectGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDirectConnectGatewaysSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeDirectConnectGatewaysError,
      },
      options,
    );
  }

  /**
   * Describe Hosted Connections
   *
   * @remarks
   * Lists the hosted connections that have been provisioned on the specified interconnect or link
   * aggregation group (LAG). Intended for use by Direct Connect Partners only.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeHostedConnectionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeHostedConnections(
    request: AwsDirectConnect.DescribeHostedConnectionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeHostedConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeHostedConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeHostedConnectionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeHostedConnectionsError,
      },
      options,
    );
  }

  /**
   * Describe Interconnect Loa
   *
   * @remarks
   * Deprecated. Use DescribeLoa instead. Gets the LOA-CFA for the specified interconnect. The
   * Letter of Authorization - Connecting Facility Assignment (LOA-CFA) is a document that is used
   * when establishing your cross connect to Amazon Web Services at the colocation facility. For
   * more information, see Requesting Cross Connects at Direct Connect Locations in the Direct
   * Connect User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeInterconnectLoaError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  describeInterconnectLoa(
    request: AwsDirectConnect.DescribeInterconnectLoaRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeInterconnectLoaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeInterconnectLoa"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeInterconnectLoaSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeInterconnectLoaError,
      },
      options,
    );
  }

  /**
   * Describe Interconnects
   *
   * @remarks
   * Lists the interconnects owned by the Amazon Web Services account or only the specified
   * interconnect.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeInterconnectsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeInterconnects(
    request: AwsDirectConnect.DescribeInterconnectsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeInterconnectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeInterconnects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeInterconnectsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeInterconnectsError,
      },
      options,
    );
  }

  /**
   * Describe Lags
   *
   * @remarks
   * Describes all your link aggregation groups (LAG) or the specified LAG.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeLagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLags(
    request: AwsDirectConnect.DescribeLagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeLagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeLagsError,
      },
      options,
    );
  }

  /**
   * Describe Loa
   *
   * @remarks
   * Gets the LOA-CFA for a connection, interconnect, or link aggregation group (LAG). The Letter of
   * Authorization - Connecting Facility Assignment (LOA-CFA) is a document that is used when
   * establishing your cross connect to Amazon Web Services at the colocation facility. For more
   * information, see Requesting Cross Connects at Direct Connect Locations in the Direct Connect
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeLoaError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLoa(
    request: AwsDirectConnect.DescribeLoaRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeLoaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLoa"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLoaSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeLoaError,
      },
      options,
    );
  }

  /**
   * Describe Locations
   *
   * @remarks
   * Lists the Direct Connect locations in the current Amazon Web Services Region. These are the
   * locations that can be selected when calling CreateConnection or CreateInterconnect.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeLocationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLocations(
    request: AwsDirectConnect.DescribeLocationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeLocationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLocations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLocationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeLocationsError,
      },
      options,
    );
  }

  /**
   * Describe Router Configuration
   *
   * @remarks
   * Details about the router.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeRouterConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRouterConfiguration(
    request: AwsDirectConnect.DescribeRouterConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeRouterConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRouterConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRouterConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeRouterConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Tags
   *
   * @remarks
   * Describes the tags associated with the specified Direct Connect resources.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTags(
    request: AwsDirectConnect.DescribeTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeTagsError,
      },
      options,
    );
  }

  /**
   * Describe Virtual Gateways
   *
   * @remarks
   * Deprecated. Use DescribeVpnGateways instead. See DescribeVPNGateways in the Amazon Elastic
   * Compute Cloud API Reference. Lists the virtual private gateways owned by the Amazon Web
   * Services account. You can create one or more Direct Connect private virtual interfaces linked
   * to a virtual private gateway.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeVirtualGatewaysError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeVirtualGateways(
    request: AwsDirectConnect.DescribeVirtualGatewaysRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeVirtualGatewaysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeVirtualGateways"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeVirtualGatewaysSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeVirtualGatewaysError,
      },
      options,
    );
  }

  /**
   * Describe Virtual Interfaces
   *
   * @remarks
   * Displays all virtual interfaces for an Amazon Web Services account. Virtual interfaces deleted
   * fewer than 15 minutes before you make the request are also returned. If you specify a
   * connection ID, only the virtual interfaces associated with the connection are returned. If you
   * specify a virtual interface ID, then only a single virtual interface is returned. A virtual
   * interface (VLAN) transmits the traffic between the Direct Connect location and the customer
   * network. If you're using an asn, the response includes the ASN value in both the asn and
   * asnLong fields. If you're using asnLong, the response returns a value of 0 (zero) for the asn
   * attribute because it exceeds the highest ASN value of 2,147,483,647 that it can support
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DescribeVirtualInterfacesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeVirtualInterfaces(
    request: AwsDirectConnect.DescribeVirtualInterfacesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DescribeVirtualInterfacesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeVirtualInterfaces"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeVirtualInterfacesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DescribeVirtualInterfacesError,
      },
      options,
    );
  }

  /**
   * Disassociate Connection From Lag
   *
   * @remarks
   * Disassociates a connection from a link aggregation group (LAG). The connection is interrupted
   * and re-established as a standalone connection (the connection is not deleted; to delete the
   * connection, use the DeleteConnection request). If the LAG has associated virtual interfaces or
   * hosted connections, they remain associated with the LAG. A disassociated connection owned by an
   * Direct Connect Partner is automatically converted to an interconnect. If disassociating the
   * connection would cause the LAG to fall below its setting for minimum number of operational
   * connections, the request fails, except when it's the last member of the LAG. If all connections
   * are disassociated, the LAG continues to exist as an empty LAG with no physical connections.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DisassociateConnectionFromLagError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateConnectionFromLag(
    request: AwsDirectConnect.DisassociateConnectionFromLagRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DisassociateConnectionFromLagError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateConnectionFromLag"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateConnectionFromLagSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DisassociateConnectionFromLagError,
      },
      options,
    );
  }

  /**
   * Disassociate Mac Sec Key
   *
   * @remarks
   * Removes the association between a MAC Security (MACsec) security key and a Direct Connect
   * connection.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.DisassociateMacSecKeyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMacSecKey(
    request: AwsDirectConnect.DisassociateMacSecKeyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.DisassociateMacSecKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisassociateMacSecKey"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisassociateMacSecKeySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.DisassociateMacSecKeyError,
      },
      options,
    );
  }

  /**
   * List Virtual Interface Test History
   *
   * @remarks
   * Lists the virtual interface failover test history.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.ListVirtualInterfaceTestHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVirtualInterfaceTestHistory(
    request: AwsDirectConnect.ListVirtualInterfaceTestHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.ListVirtualInterfaceTestHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListVirtualInterfaceTestHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListVirtualInterfaceTestHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.ListVirtualInterfaceTestHistoryError,
      },
      options,
    );
  }

  /**
   * Start Bgp Failover Test
   *
   * @remarks
   * Starts the virtual interface failover test that verifies your configuration meets your
   * resiliency requirements by placing the BGP peering session in the DOWN state. You can then send
   * traffic to verify that there are no outages. You can run the test on public, private, transit,
   * and hosted virtual interfaces. You can use ListVirtualInterfaceTestHistory to view the virtual
   * interface test history. If you need to stop the test before the test interval completes, use
   * StopBgpFailoverTest.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.StartBgpFailoverTestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startBgpFailoverTest(
    request: AwsDirectConnect.StartBgpFailoverTestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.StartBgpFailoverTestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartBgpFailoverTest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartBgpFailoverTestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.StartBgpFailoverTestError,
      },
      options,
    );
  }

  /**
   * Stop Bgp Failover Test
   *
   * @remarks
   * Stops the virtual interface failover test.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.StopBgpFailoverTestError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopBgpFailoverTest(
    request: AwsDirectConnect.StopBgpFailoverTestRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.StopBgpFailoverTestError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopBgpFailoverTest"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopBgpFailoverTestSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.StopBgpFailoverTestError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds the specified tags to the specified Direct Connect resource. Each resource can have a
   * maximum of 50 tags. Each tag consists of a key and an optional value. If a tag with the same
   * key is already associated with the resource, this action updates its value.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.TagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagResource(
    request: AwsDirectConnect.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from the specified Direct Connect resource.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagResource(
    request: AwsDirectConnect.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Connection
   *
   * @remarks
   * Updates the Direct Connect connection configuration. You can update the following parameters
   * for a connection: The connection name The connection's MAC Security (MACsec) encryption mode.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.UpdateConnectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConnection(
    request: AwsDirectConnect.UpdateConnectionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.UpdateConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.UpdateConnectionError,
      },
      options,
    );
  }

  /**
   * Update Direct Connect Gateway
   *
   * @remarks
   * Updates the name of a current Direct Connect gateway.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.UpdateDirectConnectGatewayError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDirectConnectGateway(
    request: AwsDirectConnect.UpdateDirectConnectGatewayRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.UpdateDirectConnectGatewayError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDirectConnectGateway"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateDirectConnectGatewaySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.UpdateDirectConnectGatewayError,
      },
      options,
    );
  }

  /**
   * Update Direct Connect Gateway Association
   *
   * @remarks
   * Updates the specified attributes of the Direct Connect gateway association. Add or remove
   * prefixes from the association.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.UpdateDirectConnectGatewayAssociationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDirectConnectGatewayAssociation(
    request: AwsDirectConnect.UpdateDirectConnectGatewayAssociationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.UpdateDirectConnectGatewayAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDirectConnectGatewayAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateDirectConnectGatewayAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.UpdateDirectConnectGatewayAssociationError,
      },
      options,
    );
  }

  /**
   * Update Lag
   *
   * @remarks
   * Updates the attributes of the specified link aggregation group (LAG). You can update the
   * following LAG attributes: The name of the LAG. The value for the minimum number of connections
   * that must be operational for the LAG itself to be operational. The LAG's MACsec encryption
   * mode. Amazon Web Services assigns this value to each connection which is part of the LAG. The
   * tags If you adjust the threshold value for the minimum number of operational connections,
   * ensure that the new value does not cause the LAG to fall below the threshold and become
   * non-operational.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.UpdateLagError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateLag(
    request: AwsDirectConnect.UpdateLagRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.UpdateLagError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateLag"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateLagSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.UpdateLagError,
      },
      options,
    );
  }

  /**
   * Update Virtual Interface Attributes
   *
   * @remarks
   * Updates the specified attributes of the specified virtual private interface. Setting the MTU of
   * a virtual interface to 8500 (jumbo frames) can cause an update to the underlying physical
   * connection if it wasn't updated to support jumbo frames. Updating the connection disrupts
   * network connectivity for all virtual interfaces associated with the connection for up to 30
   * seconds. To check whether your connection supports jumbo frames, call DescribeConnections. To
   * check whether your virtual interface supports jumbo frames, call DescribeVirtualInterfaces.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectConnect.UpdateVirtualInterfaceAttributesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectConnectError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateVirtualInterfaceAttributes(
    request: AwsDirectConnect.UpdateVirtualInterfaceAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectConnect.UpdateVirtualInterfaceAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateVirtualInterfaceAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateVirtualInterfaceAttributesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectConnect.UpdateVirtualInterfaceAttributesError,
      },
      options,
    );
  }
}

export namespace AwsDirectConnect {
  export type AcceptDirectConnectGatewayAssociationProposalRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class AcceptDirectConnectGatewayAssociationProposalError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcceptDirectConnectGatewayAssociationProposalError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AllocateConnectionOnInterconnectRequestParams = {
    xAmzTarget: XAmzTargetAllocateConnectionOnInterconnect;
  };

  export class AllocateConnectionOnInterconnectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AllocateConnectionOnInterconnectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AllocateHostedConnectionRequestParams = {
    xAmzTarget: XAmzTargetAllocateHostedConnection;
  };

  export class AllocateHostedConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AllocateHostedConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AllocatePrivateVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetAllocatePrivateVirtualInterface;
  };

  export class AllocatePrivateVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AllocatePrivateVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AllocatePublicVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetAllocatePublicVirtualInterface;
  };

  export class AllocatePublicVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AllocatePublicVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AllocateTransitVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetAllocateTransitVirtualInterface;
  };

  export class AllocateTransitVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AllocateTransitVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AssociateConnectionWithLagRequestParams = {
    xAmzTarget: XAmzTargetAssociateConnectionWithLag;
  };

  export class AssociateConnectionWithLagError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateConnectionWithLagError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AssociateHostedConnectionRequestParams = {
    xAmzTarget: XAmzTargetAssociateHostedConnection;
  };

  export class AssociateHostedConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateHostedConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AssociateMacSecKeyRequestParams = {
    xAmzTarget: XAmzTargetAssociateMacSecKey;
  };

  export class AssociateMacSecKeyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateMacSecKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AssociateVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetAssociateVirtualInterface;
  };

  export class AssociateVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AssociateVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmConnectionRequestParams = {
    xAmzTarget: XAmzTargetConfirmConnection;
  };

  export class ConfirmConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmCustomerAgreementRequestParams = {
    xAmzTarget: XAmzTargetConfirmCustomerAgreement;
  };

  export class ConfirmCustomerAgreementError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmCustomerAgreementError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmPrivateVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetConfirmPrivateVirtualInterface;
  };

  export class ConfirmPrivateVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmPrivateVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmPublicVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetConfirmPublicVirtualInterface;
  };

  export class ConfirmPublicVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmPublicVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmTransitVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetConfirmTransitVirtualInterface;
  };

  export class ConfirmTransitVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmTransitVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateBgpPeerRequestParams = {
    xAmzTarget: XAmzTargetCreateBgpPeer;
  };

  export class CreateBgpPeerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateBgpPeerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateConnectionRequestParams = {
    xAmzTarget: XAmzTargetCreateConnection;
  };

  export class CreateConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateDirectConnectGatewayRequestParams = {
    xAmzTarget: XAmzTargetCreateDirectConnectGateway;
  };

  export class CreateDirectConnectGatewayError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDirectConnectGatewayError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateDirectConnectGatewayAssociationRequestParams = {
    xAmzTarget: XAmzTargetCreateDirectConnectGatewayAssociation;
  };

  export class CreateDirectConnectGatewayAssociationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDirectConnectGatewayAssociationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateDirectConnectGatewayAssociationProposalRequestParams = {
    xAmzTarget: XAmzTargetCreateDirectConnectGatewayAssociationProposal;
  };

  export class CreateDirectConnectGatewayAssociationProposalError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDirectConnectGatewayAssociationProposalError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateInterconnectRequestParams = {
    xAmzTarget: XAmzTargetCreateInterconnect;
  };

  export class CreateInterconnectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateInterconnectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateLagRequestParams = {
    xAmzTarget: XAmzTargetCreateLag;
  };

  export class CreateLagError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLagError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreatePrivateVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetCreatePrivateVirtualInterface;
  };

  export class CreatePrivateVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePrivateVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreatePublicVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetCreatePublicVirtualInterface;
  };

  export class CreatePublicVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePublicVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateTransitVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetCreateTransitVirtualInterface;
  };

  export class CreateTransitVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTransitVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBgpPeerRequestParams = {
    xAmzTarget: XAmzTargetDeleteBgpPeer;
  };

  export class DeleteBgpPeerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBgpPeerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConnectionRequestParams = {
    xAmzTarget: XAmzTargetDeleteConnection;
  };

  export class DeleteConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDirectConnectGatewayRequestParams = {
    xAmzTarget: XAmzTargetDeleteDirectConnectGateway;
  };

  export class DeleteDirectConnectGatewayError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDirectConnectGatewayError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDirectConnectGatewayAssociationRequestParams = {
    xAmzTarget: XAmzTargetDeleteDirectConnectGatewayAssociation;
  };

  export class DeleteDirectConnectGatewayAssociationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDirectConnectGatewayAssociationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDirectConnectGatewayAssociationProposalRequestParams = {
    xAmzTarget: XAmzTargetDeleteDirectConnectGatewayAssociationProposal;
  };

  export class DeleteDirectConnectGatewayAssociationProposalError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDirectConnectGatewayAssociationProposalError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInterconnectRequestParams = {
    xAmzTarget: XAmzTargetDeleteInterconnect;
  };

  export class DeleteInterconnectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInterconnectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLagRequestParams = {
    xAmzTarget: XAmzTargetDeleteLag;
  };

  export class DeleteLagError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLagError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteVirtualInterfaceRequestParams = {
    xAmzTarget: XAmzTargetDeleteVirtualInterface;
  };

  export class DeleteVirtualInterfaceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteVirtualInterfaceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConnectionLoaRequestParams = {
    xAmzTarget: XAmzTargetDescribeConnectionLoa;
  };

  export class DescribeConnectionLoaError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectionLoaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConnectionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeConnections;
  };

  export class DescribeConnectionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConnectionsOnInterconnectRequestParams = {
    xAmzTarget: XAmzTargetDescribeConnectionsOnInterconnect;
  };

  export class DescribeConnectionsOnInterconnectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectionsOnInterconnectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCustomerMetadataRequest = {
    xAmzTarget: XAmzTargetDescribeCustomerMetadata;
  };

  export class DescribeCustomerMetadataError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCustomerMetadataError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDirectConnectGatewayAssociationProposalsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDirectConnectGatewayAssociationProposals;
  };

  export class DescribeDirectConnectGatewayAssociationProposalsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDirectConnectGatewayAssociationProposalsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDirectConnectGatewayAssociationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDirectConnectGatewayAssociations;
  };

  export class DescribeDirectConnectGatewayAssociationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDirectConnectGatewayAssociationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDirectConnectGatewayAttachmentsRequestParams = {
    xAmzTarget: XAmzTargetDescribeDirectConnectGatewayAttachments;
  };

  export class DescribeDirectConnectGatewayAttachmentsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDirectConnectGatewayAttachmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDirectConnectGatewaysRequestParams = {
    xAmzTarget: XAmzTargetDescribeDirectConnectGateways;
  };

  export class DescribeDirectConnectGatewaysError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDirectConnectGatewaysError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeHostedConnectionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeHostedConnections;
  };

  export class DescribeHostedConnectionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeHostedConnectionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInterconnectLoaRequestParams = {
    xAmzTarget: XAmzTargetDescribeInterconnectLoa;
  };

  export class DescribeInterconnectLoaError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInterconnectLoaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInterconnectsRequestParams = {
    xAmzTarget: XAmzTargetDescribeInterconnects;
  };

  export class DescribeInterconnectsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInterconnectsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLagsRequestParams = {
    xAmzTarget: XAmzTargetDescribeLags;
  };

  export class DescribeLagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLoaRequestParams = {
    xAmzTarget: XAmzTargetDescribeLoa;
  };

  export class DescribeLoaError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLoaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLocationsRequest = {
    xAmzTarget: XAmzTargetDescribeLocations;
  };

  export class DescribeLocationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLocationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRouterConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeRouterConfiguration;
  };

  export class DescribeRouterConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRouterConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTagsRequestParams = {
    xAmzTarget: XAmzTargetDescribeTags;
  };

  export class DescribeTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeVirtualGatewaysRequest = {
    xAmzTarget: XAmzTargetDescribeVirtualGateways;
  };

  export class DescribeVirtualGatewaysError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVirtualGatewaysError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeVirtualInterfacesRequestParams = {
    xAmzTarget: XAmzTargetDescribeVirtualInterfaces;
  };

  export class DescribeVirtualInterfacesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeVirtualInterfacesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateConnectionFromLagRequestParams = {
    xAmzTarget: XAmzTargetDisassociateConnectionFromLag;
  };

  export class DisassociateConnectionFromLagError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateConnectionFromLagError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateMacSecKeyRequestParams = {
    xAmzTarget: XAmzTargetDisassociateMacSecKey;
  };

  export class DisassociateMacSecKeyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMacSecKeyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListVirtualInterfaceTestHistoryRequestParams = {
    xAmzTarget: XAmzTargetListVirtualInterfaceTestHistory;
  };

  export class ListVirtualInterfaceTestHistoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListVirtualInterfaceTestHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartBgpFailoverTestRequestParams = {
    xAmzTarget: XAmzTargetStartBgpFailoverTest;
  };

  export class StartBgpFailoverTestError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartBgpFailoverTestError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StopBgpFailoverTestRequestParams = {
    xAmzTarget: XAmzTargetStopBgpFailoverTest;
  };

  export class StopBgpFailoverTestError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopBgpFailoverTestError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateConnectionRequestParams = {
    xAmzTarget: XAmzTargetUpdateConnection;
  };

  export class UpdateConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDirectConnectGatewayRequestParams = {
    xAmzTarget: XAmzTargetUpdateDirectConnectGateway;
  };

  export class UpdateDirectConnectGatewayError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDirectConnectGatewayError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDirectConnectGatewayAssociationRequestParams = {
    xAmzTarget: XAmzTargetUpdateDirectConnectGatewayAssociation;
  };

  export class UpdateDirectConnectGatewayAssociationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDirectConnectGatewayAssociationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateLagRequestParams = {
    xAmzTarget: XAmzTargetUpdateLag;
  };

  export class UpdateLagError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLagError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateVirtualInterfaceAttributesRequestParams = {
    xAmzTarget: XAmzTargetUpdateVirtualInterfaceAttributes;
  };

  export class UpdateVirtualInterfaceAttributesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateVirtualInterfaceAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
